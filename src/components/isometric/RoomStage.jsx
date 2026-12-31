import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GRID, VIEWBOX, findPath, iso, nearestFree, pts, tileKey } from '../../lib/iso';
import Avatar from './Avatar';
import { FloorSlab } from './primitives';

const STEP_MS = 185;
const MONO = 'JetBrains Mono, ui-monospace, monospace';

/**
 * Generic isometric room stage: clickable floor grid, BFS walking avatar,
 * depth-sorted props, pulsing interaction rings, hover labels and an exit.
 *
 * objects: [{ id, approach:[tx,ty], ring:[gx,gy], labelAt:[gx,gy,z], depth, node }]
 * decor:   [{ depth, node }]
 * exit:    { tile:[tx,ty], labelAt:[gx,gy,z], depth, render:(open)=>node }
 */
export default function RoomStage({
  room,
  palette: p,
  layout,
  backdrop,
  floorDecor,
  foreground,
  objects,
  decor = [],
  exit,
  exitOpen,
  nextRoomName,
  inspected,
  activeId,
  slabDepth = 16,
  onInspect,
  onExit,
  onLockedExit,
  onTap,
}) {
  const blocked = useMemo(() => new Set(layout.blocked), [layout.blocked]);
  const dataById = useMemo(() => Object.fromEntries(room.objects.map((o) => [o.id, o])), [room]);

  const posRef = useRef(layout.spawn);
  const [pos, setPos] = useState(layout.spawn);
  const [path, setPath] = useState([]);
  const [pending, setPending] = useState(null);
  const [facing, setFacing] = useState(1);
  const [hovered, setHovered] = useState(null);

  const handlers = useRef({ onInspect, onExit });
  handlers.current = { onInspect, onExit };

  // Walk one tile per tick; run the pending action when the path is done.
  useEffect(() => {
    if (path.length > 0) {
      const t = setTimeout(() => {
        const [next, ...rest] = path;
        const prev = posRef.current;
        const dx = next[0] - prev[0] - (next[1] - prev[1]);
        if (dx !== 0) setFacing(dx > 0 ? 1 : -1);
        posRef.current = next;
        setPos(next);
        setPath(rest);
      }, STEP_MS);
      return () => clearTimeout(t);
    }
    if (pending) {
      const t = setTimeout(() => {
        const action = pending;
        setPending(null);
        if (action.type === 'inspect') handlers.current.onInspect?.(action.id);
        if (action.type === 'exit') handlers.current.onExit?.();
      }, STEP_MS);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [path, pending]);

  const walkTo = useCallback(
    (target, action = null) => {
      const goal = blocked.has(tileKey(target[0], target[1])) ? nearestFree(target, blocked) : target;
      if (!goal) return;
      const route = findPath(posRef.current, goal, blocked);
      if (!route) return;
      setPath(route);
      setPending(action);
    },
    [blocked],
  );

  const tiles = useMemo(() => {
    const list = [];
    for (let gx = 0; gx < GRID; gx += 1) for (let gy = 0; gy < GRID; gy += 1) list.push([gx, gy]);
    return list;
  }, []);

  const activate = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  const inspectObject = (o) => {
    onTap?.();
    walkTo(o.approach, { type: 'inspect', id: o.id });
  };
  const useExit = () => {
    onTap?.();
    if (exitOpen) walkTo(exit.tile, { type: 'exit' });
    else onLockedExit?.();
  };

  const avatarDepth = pos[0] + pos[1] + 1.01;
  const items = [
    ...decor.map((d, i) => ({ kind: 'decor', depth: d.depth, key: `decor-${i}`, node: d.node })),
    ...objects.map((o) => ({ kind: 'object', depth: o.depth, key: o.id, o })),
    ...(exit ? [{ kind: 'exit', depth: exit.depth, key: 'exit' }] : []),
    { kind: 'avatar', depth: avatarDepth, key: 'avatar' },
  ].sort((a, b) => a.depth - b.depth);

  const [ax, ay] = iso(pos[0] + 0.5, pos[1] + 0.5);

  let label = null;
  if (hovered === 'exit' && exit) {
    label = {
      at: exit.labelAt,
      text: exitOpen ? `Enter ${nextRoomName}` : 'Locked',
      sub: exitOpen ? 'Click to continue' : room.unlock?.hint ?? '',
    };
  } else if (hovered) {
    const o = objects.find((ob) => ob.id === hovered);
    if (o) {
      label = {
        at: o.labelAt,
        text: dataById[o.id]?.label ?? o.id,
        sub: inspected.includes(o.id) ? '✓ Memory unlocked' : 'Click to inspect',
      };
    }
  }

  return (
    <svg
      viewBox={VIEWBOX}
      className="iso-stage h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      style={{ '--tile-hover': p.tileHover }}
      aria-label={`${room.name}: isometric room. Use Tab to reach objects.`}
    >
      <title>{room.name}</title>
      {backdrop}
      <FloorSlab p={p} depth={slabDepth} />

      {/* clickable floor */}
      <g>
        {tiles.map(([gx, gy]) => (
          <polygon
            key={`${gx}-${gy}`}
            className="iso-tile"
            points={pts([iso(gx, gy), iso(gx + 1, gy), iso(gx + 1, gy + 1), iso(gx, gy + 1)])}
            fill={(gx + gy) % 2 ? p.floorA : p.floorB}
            stroke={p.floorLine}
            strokeWidth="0.5"
            strokeOpacity="0.6"
            onClick={() => {
              onTap?.();
              walkTo([gx, gy]);
            }}
          />
        ))}
      </g>

      <g pointerEvents="none">{floorDecor}</g>

      {/* interaction rings */}
      <g pointerEvents="none">
        {objects.map((o) => (
          <Ring key={o.id} at={o.ring} color={p.accent} ink={p.ink} done={inspected.includes(o.id)} active={hovered === o.id || activeId === o.id} />
        ))}
      </g>

      {/* depth-sorted scene */}
      {items.map((item) => {
        if (item.kind === 'decor') {
          return (
            <g key={item.key} pointerEvents="none">
              {item.node}
            </g>
          );
        }
        if (item.kind === 'avatar') {
          return (
            <motion.g key="avatar" initial={false} animate={{ x: ax, y: ay }} transition={{ duration: STEP_MS / 1000, ease: 'linear' }}>
              <Avatar facing={facing} moving={path.length > 0} shirt={p.accent} ink={p.ink} />
            </motion.g>
          );
        }
        if (item.kind === 'exit') {
          return (
            <g
              key="exit"
              className="iso-object"
              role="button"
              tabIndex={0}
              aria-label={exitOpen ? `Enter ${nextRoomName}` : `Locked. ${room.unlock?.hint ?? ''}`}
              onClick={useExit}
              onKeyDown={activate(useExit)}
              onMouseEnter={() => setHovered('exit')}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered('exit')}
              onBlur={() => setHovered(null)}
            >
              {exit.render(exitOpen)}
            </g>
          );
        }
        const { o } = item;
        return (
          <motion.g
            key={o.id}
            className="iso-object"
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${dataById[o.id]?.label ?? o.id}`}
            onClick={() => inspectObject(o)}
            onKeyDown={activate(() => inspectObject(o))}
            onMouseEnter={() => setHovered(o.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(o.id)}
            onBlur={() => setHovered(null)}
            animate={{ y: hovered === o.id ? -2 : 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            {o.node}
          </motion.g>
        );
      })}

      {foreground && <g pointerEvents="none">{foreground}</g>}

      <AnimatePresence>{label && <Label key={label.text} {...label} ink="#14110F" paper={p.pop ?? '#F2C14E'} />}</AnimatePresence>
    </svg>
  );
}

/** Pulsing floor ring marking an interactive object. */
function Ring({ at, color, ink, done, active }) {
  const [cx, cy] = iso(at[0], at[1]);
  return (
    <g>
      {!done && (
        <motion.ellipse
          cx={cx}
          cy={cy}
          rx="20"
          ry="10"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          initial={{ scale: 0.8, opacity: 0.7 }}
          animate={{ scale: [0.8, 1.35], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      <ellipse
        cx={cx}
        cy={cy}
        rx={active ? 18 : 15}
        ry={active ? 9 : 7.5}
        fill={done ? ink : color}
        fillOpacity={done ? 0.06 : 0.12}
        stroke={done ? ink : color}
        strokeOpacity={done ? 0.35 : 0.9}
        strokeWidth="1"
        strokeDasharray={done ? '2 2' : undefined}
      />
      {done && <circle cx={cx} cy={cy} r="1.6" fill={ink} opacity="0.5" />}
    </g>
  );
}

/** Crisp floating label: solid paper, hairline ink border, mono type. */
function Label({ at, text, sub, ink, paper }) {
  const [x, y] = iso(at[0], at[1], at[2]);
  const title = text.toUpperCase();
  const w = Math.max(title.length * 6.4, sub.length * 4.3) + 20;
  const h = 30;
  const left = Math.min(Math.max(x - w / 2, 6), 594 - w);
  const top = Math.max(y - h - 10, 4);
  return (
    <motion.g
      pointerEvents="none"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.16 }}
    >
      <line x1={x} y1={top + h} x2={x} y2={y} stroke={ink} strokeWidth="1.6" />
      <circle cx={x} cy={y} r="2.2" fill={ink} />
      <rect x={left + 3} y={top + 3} width={w} height={h} fill={ink} />
      <rect x={left} y={top} width={w} height={h} fill={paper} stroke={ink} strokeWidth="2" />
      <text x={left + 9} y={top + 14} fontFamily="Anton, Impact, sans-serif" fontSize="12" fill={ink} letterSpacing="0.6">
        {title}
      </text>
      <text x={left + 9} y={top + 24.5} fontFamily={MONO} fontSize="6.6" fontWeight="700" fill={ink} opacity="0.8">
        {sub}
      </text>
    </motion.g>
  );
}
