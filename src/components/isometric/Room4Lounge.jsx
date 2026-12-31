import { motion } from 'framer-motion';
import RoomStage from './RoomStage';
import { Box, Mug, OnFloor, OnWallL, OnWallR, Plant, Pot, RoomWalls, Shadow, lineXY } from './primitives';
import { ORIGIN, iso, pts, seeded, shade, u } from '../../lib/iso';

/* Room 04: The Rooftop Lounge. Mint paper sky, charcoal ink, coral. */

const LAYOUT = {
  spawn: [4, 7],
  blocked: ['0,1', '0,2', '0,3', '1,3', '2,3', '1,4', '2,4', '3,3', '4,3', '3,4', '4,4', '3,2', '4,2', '2,2', '0,6', '6,0', '3,0', '4,0'],
};

const MONO = 'JetBrains Mono, monospace';
const PARAPET = 28;

/* ------------------------------ objects ------------------------------ */

function LoungeChairBack({ p }) {
  // chair facing the table from the back (back rest along gy = 2.0)
  const c = p.accent;
  return (
    <g>
      <Shadow x={3.4} y={2.0} w={1.0} d={1.0} />
      <Box x={3.4} y={2.0} w={1.0} d={1.0} z={4} h={14} color={c} />
      <Box x={3.4} y={2.0} w={1.0} d={0.22} z={18} h={26} color={shade(c, -0.05)} />
      <Box x={3.4} y={2.22} w={0.16} d={0.78} z={18} h={10} color={c} />
      <Box x={3.56} y={2.22} w={0.68} d={0.72} z={18} h={5} color={shade(c, 0.25)} />
      <Box x={4.24} y={2.22} w={0.16} d={0.78} z={18} h={10} color={c} />
    </g>
  );
}

function LoungeChairSide({ p }) {
  // chair facing the table from the left (back rest along gx = 1.95)
  const c = p.accent;
  return (
    <g>
      <Shadow x={1.95} y={3.3} w={1.0} d={1.0} />
      <Box x={1.95} y={3.3} w={1.0} d={1.0} z={4} h={14} color={c} />
      <Box x={1.95} y={3.3} w={0.22} d={1.0} z={18} h={26} color={shade(c, -0.05)} />
      <Box x={2.17} y={3.3} w={0.78} d={0.16} z={18} h={10} color={c} />
      <Box x={2.17} y={3.46} w={0.72} d={0.68} z={18} h={5} color={shade(c, 0.25)} />
      <Box x={2.17} y={4.14} w={0.78} d={0.16} z={18} h={10} color={c} />
      {/* folded throw blanket */}
      <Box x={2.35} y={3.5} w={0.4} d={0.5} z={23} h={3} color="#F2E8CF" />
    </g>
  );
}

function LoungeSet({ p }) {
  const legs = [
    [3.45, 3.5],
    [4.5, 3.5],
    [3.45, 4.2],
    [4.5, 4.2],
  ];
  return (
    <g>
      <LoungeChairSide p={p} />
      <LoungeChairBack p={p} />
      <Shadow x={3.4} y={3.45} w={1.2} d={0.85} />
      {legs.map(([x, y], i) => (
        <Box key={i} x={x} y={y} w={0.06} d={0.06} h={16} color={p.woodDark} />
      ))}
      <Box x={3.4} y={3.45} w={1.2} d={0.85} z={16} h={4} color={p.wood} />
      <OnFloor gx={3.5} gy={3.9} z={20.2}>
        <rect x="0" y="0" width="14" height="10" fill={p.ink} transform="rotate(-10 7 5)" />
        <rect x="1.5" y="1.5" width="8" height="1" fill="#EDF6F9" opacity="0.6" transform="rotate(-10 7 5)" />
      </OnFloor>
      <Mug gx={4.2} gy={3.65} z={20} fill={p.accent} />
      <Mug gx={4.35} gy={4.1} z={20} fill="#EDF6F9" />
      <Pot gx={3.75} gy={3.6} z={20} r={2.8} h={9} fill="#EDF6F9" />
      <line {...lineXY(iso(3.75, 3.6, 29), iso(3.7, 3.58, 40))} stroke={p.plant} strokeWidth="0.9" />
      <circle cx={iso(3.7, 3.58, 41)[0]} cy={iso(3.7, 3.58, 41)[1]} r="2.6" fill={p.accent} />
      <circle cx={iso(3.7, 3.58, 41)[0]} cy={iso(3.7, 3.58, 41)[1]} r="1" fill="#F2E8CF" />
    </g>
  );
}

function Mailbox({ p }) {
  const W = u(0.55);
  return (
    <g>
      <Shadow x={0.3} y={6.2} w={0.55} d={0.62} />
      <Box x={0.52} y={6.44} w={0.12} d={0.12} h={46} color={p.ink} />
      <Box x={0.3} y={6.15} w={0.55} d={0.62} z={46} h={22} color={p.accent} />
      <Box x={0.28} y={6.13} w={0.59} d={0.66} z={68} h={6} color={shade(p.accent, 0.12)} />
      <OnWallR gx={0.3} gy={6.77} z={66}>
        <rect x="3" y="4" width={W - 6} height="3" fill={shade(p.accent, -0.45)} />
        {/* a letter peeking out */}
        <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          <rect x="5" y="0" width={W - 10} height="6" fill="#FFFDF7" stroke={p.ink} strokeWidth="0.3" />
          <path d={`M5 0 L${W / 2} 4 L${W - 5} 0`} fill="none" stroke={p.ink} strokeWidth="0.4" />
        </motion.g>
        <text x={W / 2} y="16" textAnchor="middle" fontFamily={MONO} fontSize="3.6" fill="#FFFDF7" letterSpacing="0.4">
          MAIL
        </text>
      </OnWallR>
      {/* flag */}
      <OnWallL gx={0.85} gy={6.62} z={74}>
        <rect x="0" y="0" width="1.4" height="20" fill={p.ink} />
        <motion.rect x="1.4" y="0" width="8" height="5" fill={p.ink} style={{ originX: '1.4px', originY: '2.5px' }} animate={{ rotate: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }} />
      </OnWallL>
      <Plant gx={0.95} gy={7.4} scale={0.7} variant="leafy" pot={p.ink} leaf={p.plant} />
    </g>
  );
}

function DirectoryStand({ p, labels }) {
  const [a, b, c] = labels;
  return (
    <g>
      <Shadow x={6.25} y={0.45} w={0.4} d={0.4} />
      <Box x={6.25} y={0.45} w={0.4} d={0.4} h={4} color={p.ink} />
      <Box x={6.4} y={0.6} w={0.1} d={0.1} z={4} h={96} color={p.ink} />
      <circle cx={iso(6.45, 0.65, 103)[0]} cy={iso(6.45, 0.65, 103)[1]} r="3" fill={p.accent} />
      <OnWallR gx={6.5} gy={0.66} z={92}>
        <polygon points="0,0 40,0 46,6 40,12 0,12" fill={p.accent} />
        <text x="4" y="8.2" fontFamily={MONO} fontSize="5.2" fill="#FFFDF7" fontWeight="700">
          {a?.toUpperCase()}
        </text>
      </OnWallR>
      <OnWallL gx={6.5} gy={0.6} z={74}>
        <polygon points="0,0 -40,0 -46,6 -40,12 0,12" fill={p.ink} />
        <text x="-4" y="8.2" textAnchor="end" fontFamily={MONO} fontSize="5.2" fill="#EDF6F9" fontWeight="700">
          {b?.toUpperCase()}
        </text>
      </OnWallL>
      <OnWallR gx={6.4} gy={0.66} z={56}>
        <polygon points="0,0 -40,0 -46,6 -40,12 0,12" fill="#FFFDF7" stroke={p.ink} strokeWidth="0.6" />
        <text x="-4" y="8.2" textAnchor="end" fontFamily={MONO} fontSize="5.2" fill={p.ink} fontWeight="700">
          {c?.toUpperCase()} ↓
        </text>
      </OnWallR>
    </g>
  );
}

/* ------------------------------- decor ------------------------------- */

function Parasol({ p }) {
  const cx = 2.6;
  const cy = 2.4;
  const segs = 8;
  const rim = Array.from({ length: segs }, (_, i) => {
    const a = (i / segs) * Math.PI * 2;
    return iso(cx + Math.cos(a) * 1.05, cy + Math.sin(a) * 1.05, 92);
  });
  const apex = iso(cx, cy, 112);
  return (
    <g>
      <ellipse cx={iso(cx + 0.4, cy + 0.2)[0]} cy={iso(cx + 0.4, cy + 0.2)[1]} rx="40" ry="18" fill={p.ink} opacity="0.05" />
      <Box x={cx - 0.15} y={cy - 0.15} w={0.3} d={0.3} h={5} color={p.ink} />
      <Box x={cx - 0.03} y={cy - 0.03} w={0.06} d={0.06} z={5} h={104} color="#F8FBFC" />
      {rim.map((pt, i) => (
        <polygon key={i} points={pts([apex, pt, rim[(i + 1) % segs]])} fill={i % 2 ? p.accent : '#FFF8F2'} stroke={p.ink} strokeOpacity="0.15" strokeWidth="0.5" />
      ))}
    </g>
  );
}

function Planter({ p }) {
  const rnd = seeded(19);
  const grass = Array.from({ length: 22 }, () => [0.15 + rnd() * 0.4, 1.2 + rnd() * 2.0, 10 + rnd() * 16, (rnd() - 0.5) * 6]);
  return (
    <g>
      <Box x={0.1} y={1.1} w={0.55} d={2.2} h={20} color={p.wood} />
      <polygon points={pts([iso(0.15, 1.15, 20), iso(0.6, 1.15, 20), iso(0.6, 3.25, 20), iso(0.15, 3.25, 20)])} fill="#5b4330" />
      {grass.map(([x, y, h, lean], i) => {
        const [bx, by] = iso(x, y, 20);
        return <path key={i} d={`M${bx} ${by} q${lean} ${-h * 0.6} ${lean * 1.6} ${-h}`} stroke={i % 3 ? p.plant : shade(p.plant, -0.2)} strokeWidth="1.1" fill="none" />;
      })}
      {grass.slice(0, 7).map(([x, y, h, lean], i) => {
        const [bx, by] = iso(x, y, 20);
        return <circle key={`f${i}`} cx={bx + lean * 1.6} cy={by - h} r="1.6" fill={i % 2 ? p.accent : '#FFF8F2'} />;
      })}
    </g>
  );
}

/* ------------------------------ backdrop ----------------------------- */

function Skyline({ p }) {
  const rnd = seeded(42);
  const base = (x) => ORIGIN.y + Math.abs(x - ORIGIN.x) / 2;
  const layer = (seed, minH, maxH, opacity) => {
    const r = seeded(seed);
    const out = [];
    let x = 48;
    while (x < 552) {
      const w = 18 + r() * 26;
      const x1 = Math.min(x + w, 552);
      const bottom = Math.max(base(x), base(x1)) + 4;
      const top = Math.min(base(x), base(x1)) - (minH + r() * (maxH - minH));
      out.push({ x, w: x1 - x, top, bottom, win: r() > 0.4 });
      x = x1 + 2 + r() * 6;
    }
    return out.map((bld, i) => (
      <g key={`${seed}-${i}`} opacity={opacity}>
        <rect x={bld.x} y={bld.top} width={bld.w} height={bld.bottom - bld.top} fill={p.ink} />
        {bld.win &&
          Array.from({ length: Math.floor((bld.bottom - bld.top - 30) / 9) }, (_, k) => (
            <rect key={k} x={bld.x + 4} y={bld.top + 6 + k * 9} width={bld.w - 8} height="1.4" fill="#EDF6F9" opacity="0.5" />
          ))}
      </g>
    ));
  };
  const clouds = Array.from({ length: 4 }, () => [60 + rnd() * 460, 30 + rnd() * 60, 0.7 + rnd() * 0.6]);
  return (
    <g pointerEvents="none">
      <circle cx="468" cy="96" r="34" fill={p.accent} opacity="0.3" />
      {clouds.map(([x, y, s], i) => (
        <motion.g key={i} animate={{ x: [0, 14, 0] }} transition={{ duration: 26 + i * 6, repeat: Infinity, ease: 'easeInOut' }}>
          <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity="0.9">
            <rect x="-26" y="-6" width="52" height="12" rx="6" />
            <circle cx="-8" cy="-7" r="9" />
            <circle cx="8" cy="-4" r="7" />
          </g>
        </motion.g>
      ))}
      {layer(7, 30, 90, 0.09)}
      {layer(13, 10, 50, 0.15)}
    </g>
  );
}

function StringLights({ p }) {
  const poles = [
    [0.12, 0.12, 120],
    [7.75, 0.12, 104],
    [0.12, 7.75, 104],
  ];
  const curve = (a, b, sag) => {
    const pa = iso(a[0], a[1], a[2]);
    const pb = iso(b[0], b[1], b[2]);
    const ctrl = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 + sag];
    const bulbs = Array.from({ length: 11 }, (_, i) => {
      const t = (i + 1) / 12;
      const x = (1 - t) ** 2 * pa[0] + 2 * (1 - t) * t * ctrl[0] + t ** 2 * pb[0];
      const y = (1 - t) ** 2 * pa[1] + 2 * (1 - t) * t * ctrl[1] + t ** 2 * pb[1];
      return [x, y];
    });
    return { d: `M${pa.join(' ')} Q${ctrl.join(' ')} ${pb.join(' ')}`, bulbs };
  };
  const lines = [curve(poles[0], poles[1], 46), curve(poles[0], poles[2], 46)];
  return (
    <g pointerEvents="none">
      {poles.map(([x, y, h], i) => (
        <Box key={i} x={x - 0.04} y={y - 0.04} w={0.08} d={0.08} h={h} color={p.ink} />
      ))}
      {lines.map((l, i) => (
        <g key={i}>
          <path d={l.d} fill="none" stroke={p.ink} strokeWidth="0.6" opacity="0.6" />
          {l.bulbs.map(([x, y], k) => (
            <g key={k}>
              <line x1={x} y1={y} x2={x} y2={y + 2.4} stroke={p.ink} strokeWidth="0.5" opacity="0.6" />
              <circle cx={x} cy={y + 4.2} r="2" fill={k % 3 === 0 ? p.accent : '#FFF3D6'} stroke={p.ink} strokeOpacity="0.25" strokeWidth="0.4" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function Backdrop({ p }) {
  const N = 8;
  const rail = [];
  for (let i = 0; i <= N; i += 1) {
    rail.push(<line key={`l${i}`} {...lineXY(iso(0, i, PARAPET), iso(0, i, PARAPET + 22))} stroke={p.ink} strokeWidth="0.9" opacity="0.5" />);
    rail.push(<line key={`r${i}`} {...lineXY(iso(i, 0, PARAPET), iso(i, 0, PARAPET + 22))} stroke={p.ink} strokeWidth="0.9" opacity="0.5" />);
  }
  return (
    <g pointerEvents="none">
      <Skyline p={p} />
      <RoomWalls p={p} height={PARAPET} thickness={0.25} baseboard={0} />
      {rail}
      <line {...lineXY(iso(0, 0, PARAPET + 22), iso(0, N, PARAPET + 22))} stroke={p.ink} strokeWidth="1.4" opacity="0.6" />
      <line {...lineXY(iso(0, 0, PARAPET + 22), iso(N, 0, PARAPET + 22))} stroke={p.ink} strokeWidth="1.4" opacity="0.6" />
    </g>
  );
}

function FloorDecor({ p }) {
  const boards = [];
  for (let i = 1; i < 16; i += 1) {
    boards.push(<line key={i} {...lineXY(iso(0, i / 2), iso(8, i / 2))} stroke={p.floorLine} strokeWidth="0.5" opacity="0.8" />);
  }
  return (
    <g>
      {boards}
      <OnFloor gx={4.1} gy={3.9}>
        <ellipse cx="0" cy="0" rx={u(2.3)} ry={u(1.9)} fill={p.soft} opacity="0.85" />
        <ellipse cx="0" cy="0" rx={u(2.0)} ry={u(1.6)} fill="none" stroke="#FFF8F2" strokeWidth="1.2" strokeDasharray="3 3" />
      </OnFloor>
    </g>
  );
}

/** Building facade under the roof deck: thick slab with windows. */
function Facade({ p }) {
  return (
    <g pointerEvents="none">
      <OnWallR gx={0} gy={8} z={-6}>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={8 + i * u(1)} y="4" width={u(1) - 16} height="14" fill={p.ink} opacity="0.16" />
        ))}
      </OnWallR>
      <OnWallL gx={8} gy={8} z={-6}>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={8 + i * u(1)} y="4" width={u(1) - 16} height="14" fill={p.ink} opacity="0.2" />
        ))}
      </OnWallL>
    </g>
  );
}

/* -------------------------------- room ------------------------------- */

export default function Room4Lounge(props) {
  const p = props.palette;
  const directory = props.room.objects.find((o) => o.id === 'directory');
  const labels = (directory?.links ?? []).slice(0, 3).map((l) => l.label);

  const objects = [
    { id: 'lounge-set', approach: [4, 5], ring: [4.3, 5.35], labelAt: [3.6, 3.2, 70], depth: 7.9, node: <LoungeSet p={p} /> },
    { id: 'mailbox', approach: [1, 6], ring: [1.35, 6.45], labelAt: [0.55, 6.45, 96], depth: 7.05, node: <Mailbox p={p} /> },
    { id: 'directory', approach: [6, 1], ring: [6.5, 1.55], labelAt: [6.45, 0.65, 122], depth: 7.1, node: <DirectoryStand p={p} labels={labels} /> },
  ];
  const decor = [
    { depth: 4.8, node: <Parasol p={p} /> },
    { depth: 2.6, node: <Planter p={p} /> },
    { depth: 3.4, node: <Plant gx={3.5} gy={0.45} scale={1.2} variant="tall" pot={p.ink} leaf={p.plant} /> },
    { depth: 4.95, node: <Plant gx={4.5} gy={0.45} scale={1.05} variant="leafy" pot={p.accent} leaf={p.plant} /> },
    { depth: -20, node: <StringLights p={p} /> },
  ];

  return (
    <RoomStage
      {...props}
      layout={LAYOUT}
      slabDepth={34}
      backdrop={<Backdrop p={p} />}
      floorDecor={
        <>
          <FloorDecor p={p} />
          <Facade p={p} />
        </>
      }
      objects={objects}
      decor={decor}
    />
  );
}
