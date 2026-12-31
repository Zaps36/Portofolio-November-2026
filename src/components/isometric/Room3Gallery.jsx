import { motion } from 'framer-motion';
import RoomStage from './RoomStage';
import { Box, OnFloor, OnWallL, OnWallR, Padlock, Plant, RoomWalls, Shadow, SignPlate, lineXY } from './primitives';
import { iso, pts, shade, u } from '../../lib/iso';

/* Room 03: The Gallery of Milestones. Golden hour, navy, brass. */

const LAYOUT = {
  spawn: [2, 6],
  blocked: ['0,4', '0,5', '0,6', '0,7', '3,4', '4,4', '6,5', '7,5'],
};

const MONO = 'JetBrains Mono, monospace';

/* ------------------------------ objects ------------------------------ */

function Trophy({ x, y, s = 1, brass }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-3" width="10" height="3" fill={shade(brass, -0.3)} />
      <rect x="-1.4" y="-9" width="2.8" height="6" fill={brass} />
      <path d="M-8 -22 L8 -22 Q8 -10 0 -9 Q-8 -10 -8 -22 Z" fill={brass} />
      <path d="M2 -22 L8 -22 Q8 -11 2 -9.4 Z" fill="#000" opacity="0.12" />
      <path d="M-8 -20 q-5 1 -3 6 q1 2 4 2" fill="none" stroke={brass} strokeWidth="1.2" />
      <path d="M8 -20 q5 1 3 6 q-1 2 -4 2" fill="none" stroke={brass} strokeWidth="1.2" />
      <rect x="-5" y="-20" width="1.4" height="6" fill="#fff" opacity="0.4" />
    </g>
  );
}

function TrophyCabinet({ p }) {
  const W = u(2.3);
  const brass = p.brass;
  const shelves = [8, 42, 76];
  return (
    <g>
      <Shadow x={0} y={4.9} w={0.8} d={2.3} />
      <Box x={0} y={4.9} w={0.8} d={2.3} h={116} color={p.wood} />
      <OnWallL gy={7.2} gx={0.8} z={0}>
        <rect x="4" y="-112" width={W - 8} height="104" fill={shade(p.wood, -0.45)} />
        {shelves.map((s) => (
          <rect key={s} x="4" y={-s - 3} width={W - 8} height="3" fill={brass} opacity="0.85" />
        ))}
        {/* publications */}
        {[
          [10, 22, '#F2E9E4'],
          [15, 20, '#C9ADA7'],
          [20, 23, brass],
          [25.5, 19, '#4A4E69'],
        ].map(([x, h, c]) => (
          <rect key={x} x={x} y={-11 - h} width="4.6" height={h} fill={c} />
        ))}
        <rect x="36" y="-16" width="20" height="5" fill="#F2E9E4" />
        <rect x="38" y="-20.5" width="18" height="4.5" fill="#C9ADA7" />
        <rect x="62" y="-30" width="12" height="19" fill="#F2E9E4" />
        <rect x="64" y="-27" width="8" height="1" fill="#22223B" />
        <rect x="64" y="-24.5" width="6" height="1" fill="#22223B" opacity="0.6" />
        {/* trophies & medals */}
        <Trophy x={18} y={-45} brass={brass} />
        <g transform="translate(44 -45)">
          <path d="M-4 -26 L0 -14 L4 -26" fill="none" stroke="#9A031E" strokeWidth="2.4" />
          <circle cx="0" cy="-10" r="5.4" fill={brass} />
          <circle cx="0" cy="-10" r="3.2" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.6" />
        </g>
        <rect x="58" y="-63" width="16" height="18" fill={shade(p.wood, 0.2)} />
        <rect x="60.5" y="-60.5" width="11" height="9" fill={brass} />
        <Trophy x={24} y={-79} s={1.35} brass={brass} />
        <g transform="translate(55 -79)">
          <path d="M0 -24 L3 -16 L11 -15 L5 -10 L7 -2 L0 -6.5 L-7 -2 L-5 -10 L-11 -15 L-3 -16 Z" fill={brass} />
          <rect x="-6" y="-2" width="12" height="2" fill={shade(brass, -0.3)} />
        </g>
        {/* glass + reflections */}
        <rect x="4" y="-112" width={W - 8} height="104" fill="#DCE3E6" opacity="0.14" />
        <path d={`M16 -112 L4 -92 M30 -112 L6 -72 M${W - 20} -60 L${W - 34} -36`} stroke="#fff" strokeOpacity="0.35" strokeWidth="1.6" />
        <rect x={W / 2 - 0.6} y="-112" width="1.2" height="104" fill={brass} opacity="0.7" />
      </OnWallL>
      <Box x={0.2} y={5.7} w={0.35} d={0.35} z={116} h={4} color={brass} />
      <Trophy x={iso(0.37, 5.87, 120)[0]} y={iso(0.37, 5.87, 120)[1]} s={0.9} brass={brass} />
    </g>
  );
}

function ProjectorScreen({ p, slideTitle }) {
  const W = u(3.6);
  const title = (slideTitle || 'Case Study').split(':')[0].toUpperCase().slice(0, 26);
  return (
    <g>
      <Box x={1.25} y={0} w={3.9} d={0.14} z={140} h={7} color="#1A1A2E" />
      <OnWallR gx={1.4} gy={0.03} z={139}>
        <rect x="1.5" y="1.5" width={W} height="84" fill="#000" opacity="0.18" />
        <rect x="0" y="0" width={W} height="84" fill="#FAF7F2" />
        <rect x="0" y="0" width={W} height="11" fill="#22223B" />
        <text x="6" y="7.6" fontFamily={MONO} fontSize="5" fill="#F2E9E4" letterSpacing="0.4">
          CASE STUDY 01 · {title}
        </text>
        <rect x="7" y="17" width="54" height="40" fill="#C9ADA7" />
        <path d="M7 57 L24 36 L36 48 L46 40 L61 57 Z" fill="#9A8C98" />
        <circle cx="49" cy="27" r="5" fill={p.brass} />
        {[18, 24, 30, 36].map((y, i) => (
          <rect key={y} x="69" y={y} width={i === 3 ? 30 : 50} height="2" fill="#4A4E69" opacity={0.5 - i * 0.07} />
        ))}
        <text x="69" y="56" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15" fill="#22223B">
          −38%
        </text>
        <text x="69" y="63" fontFamily={MONO} fontSize="4" fill="#4A4E69">
          UI BUG REPORTS
        </text>
        <rect x="7" y="66" width="22" height="7" fill={p.brass} />
        <text x="18" y="71" textAnchor="middle" fontFamily={MONO} fontSize="3.8" fill="#22223B">
          LIVE DEMO
        </text>
        <rect x="32" y="66" width="22" height="7" fill="none" stroke="#22223B" strokeWidth="0.6" />
        <text x="43" y="71" textAnchor="middle" fontFamily={MONO} fontSize="3.8" fill="#22223B">
          GITHUB
        </text>
        <rect x="0" y="82" width={W} height="3" fill="#22223B" />
        <line x1={W / 2} y1="85" x2={W / 2} y2="95" stroke="#22223B" strokeWidth="0.6" />
        <circle cx={W / 2} cy="97" r="2" fill="none" stroke="#22223B" strokeWidth="0.8" />
      </OnWallR>
    </g>
  );
}

function Timeline({ p, years }) {
  const W = u(4);
  const art = [
    (x) => <circle cx={x} cy="20" r="6" fill="#C9ADA7" />,
    (x) => <path d={`M${x - 8} 30 L${x} 12 L${x + 8} 30 Z`} fill="#9A8C98" />,
    (x) => <rect x={x - 6} y="14" width="12" height="12" fill={p.brass} transform={`rotate(45 ${x} 20)`} />,
    (x) => (
      <g>
        <rect x={x - 8} y="22" width="5" height="8" fill="#4A4E69" />
        <rect x={x - 2.5} y="17" width="5" height="13" fill="#C9ADA7" />
        <rect x={x + 3} y="12" width="5" height="18" fill={p.brass} />
      </g>
    ),
  ];
  return (
    <OnWallL gy={4.4} z={128}>
      <text x="4" y="0" fontFamily={MONO} fontSize="5.4" fill={p.brass} letterSpacing="0.8">
        WORK · ROLES
      </text>
      <line x1="4" y1="46" x2={W - 4} y2="46" stroke={p.brass} strokeWidth="1.2" />
      {years.slice(0, 4).map((year, i) => {
        const cx = 20 + i * 34;
        return (
          <g key={i}>
            <line x1={cx} y1="-4" x2={cx - 10} y2="6" stroke={p.brass} strokeWidth="0.4" />
            <line x1={cx} y1="-4" x2={cx + 10} y2="6" stroke={p.brass} strokeWidth="0.4" />
            <rect x={cx - 13} y="5" width="26" height="31" fill={p.brass} />
            <rect x={cx - 11} y="7" width="22" height="27" fill="#F2E9E4" />
            {art[i % art.length](cx)}
            <circle cx={cx} cy="46" r="2.6" fill={p.brass} />
            <text x={cx} y="57" textAnchor="middle" fontFamily={MONO} fontSize="6.4" fill="#F2E9E4">
              {year}
            </text>
          </g>
        );
      })}
    </OnWallL>
  );
}

/* ------------------------------- decor ------------------------------- */

function Bench({ p }) {
  return (
    <g>
      <Shadow x={3} y={4.6} w={1.8} d={0.5} />
      {[3.05, 4.65].map((x) => (
        <Box key={x} x={x} y={4.64} w={0.1} d={0.42} h={18} color={p.ink} />
      ))}
      <Box x={3} y={4.6} w={1.8} d={0.5} z={18} h={5} color={p.wood} />
      <OnFloor gx={3.9} gy={4.68} z={23.2}>
        <rect x="0" y="0" width="16" height="10" fill="#F2E9E4" transform="rotate(8 8 5)" />
        <rect x="2" y="2" width="10" height="1" fill={p.ink} opacity="0.5" transform="rotate(8 8 5)" />
      </OnFloor>
    </g>
  );
}

function Sculpture({ p }) {
  return (
    <g>
      <Shadow x={6.2} y={5.6} w={0.75} d={0.75} />
      <Box x={6.2} y={5.6} w={0.75} d={0.75} h={36} color="#E9DDD6" />
      <Box x={6.3} y={5.7} w={0.55} d={0.55} z={36} h={8} color={p.ink} />
      <Box x={6.36} y={5.76} w={0.3} d={0.3} z={44} h={18} color={p.soft} />
      <Box x={6.66} y={5.76} w={0.14} d={0.3} z={44} h={10} color={p.brass} />
      <Box x={6.36} y={5.76} w={0.44} d={0.14} z={62} h={4} color={shade(p.soft, 0.2)} />
      <OnWallR gx={6.3} gy={6.35} z={30}>
        <rect x="0" y="0" width="16" height="6" fill={p.ink} />
        <text x="8" y="4.2" textAnchor="middle" fontFamily={MONO} fontSize="3" fill="#F2E9E4">
          No. 03
        </text>
      </OnWallR>
    </g>
  );
}

function Projector() {
  const top = iso(3.27, 3.05, 150);
  return (
    <g>
      <line x1={top[0]} y1="0" x2={top[0]} y2={top[1]} stroke="#1A1A2E" strokeWidth="1.2" />
      <Box x={3.05} y={2.8} w={0.45} d={0.5} z={136} h={12} color="#2B2B45" />
      <circle cx={iso(3.27, 2.8, 142)[0]} cy={iso(3.27, 2.8, 142)[1]} r="2" fill="#FFF4D6" />
    </g>
  );
}

/* ------------------------------ backdrop ----------------------------- */

function Backdrop({ p }) {
  const N = 8;
  return (
    <g pointerEvents="none">
      <RoomWalls p={p} capColor={shade(p.wallR, 0.18)} />
      {/* picture rail */}
      <line {...lineXY(iso(0, 0, 134), iso(0, N, 134))} stroke={p.brass} strokeWidth="1" opacity="0.8" />
      <line {...lineXY(iso(0, 0, 134), iso(N, 0, 134))} stroke={p.brass} strokeWidth="1" opacity="0.8" />
      {/* golden-hour light on the right wall */}
      <polygon points={pts([iso(5.2, 0, 150), iso(7.9, 0, 120), iso(7.9, 0, 20), iso(5.2, 0, 50)])} fill="#F5D7A1" opacity="0.1" />
      {/* wall sconces */}
      {[
        [0.6, 'R'],
        [7.8, 'L'],
      ].map(([g, side]) => {
        const Wall = side === 'R' ? OnWallR : OnWallL;
        const props = side === 'R' ? { gx: g, z: 112 } : { gy: g, z: 112 };
        return (
          <Wall key={side} {...props}>
            <rect x="0" y="0" width="5" height="10" fill={p.brass} />
            <path d="M-3 -1 L8 -1 L6 -8 L-1 -8 Z" fill="#F2E9E4" />
          </Wall>
        );
      })}
    </g>
  );
}

function FloorDecor({ p }) {
  return (
    <g>
      <polygon points={pts([iso(4.6, 0), iso(7.9, 0), iso(7.2, 3.6), iso(4.2, 3.6)])} fill="#F5D7A1" opacity="0.28" />
      <OnFloor gx={2.75} gy={1.4}>
        <rect x="0" y="0" width={u(2.3)} height={u(6)} fill={p.ink} opacity="0.88" />
        <rect x="4" y="4" width={u(2.3) - 8} height={u(6) - 8} fill="none" stroke={p.brass} strokeWidth="1" />
      </OnFloor>
    </g>
  );
}

/* --------------------------- glass doors ----------------------------- */

function GlassDoors({ open, p }) {
  const W = u(2.2);
  const half = (W - 6) / 2;
  const tr = { duration: 1.2, ease: [0.65, 0, 0.35, 1] };
  return (
    <g>
      <OnWallR gx={5.5} z={112}>
        <rect x="0" y="0" width={W} height="112" fill={shade(p.brass, -0.15)} />
        <rect x="3" y="3" width={W - 6} height="109" fill={open ? '#EDF6F9' : '#15152A'} />
        {open && (
          <g>
            <circle cx={W * 0.68} cy="36" r="10" fill="#E07A5F" opacity="0.55" />
            <rect x="3" y="62" width={W - 6} height="10" fill="#1D3557" opacity="0.14" />
            <rect x="3" y="84" width={W - 6} height="28" fill="#DCE9ED" />
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={6 + i * 11} y="72" width="1" height="12" fill="#1D3557" opacity="0.5" />
            ))}
            <rect x="3" y="72" width={W - 6} height="1.2" fill="#1D3557" opacity="0.5" />
          </g>
        )}
        <motion.g initial={false} style={{ originX: 0 }} animate={{ scaleX: open ? 0.14 : 1 }} transition={tr}>
          <rect x="3" y="3" width={half} height="109" fill="#BFD3DA" opacity="0.4" stroke={p.brass} strokeWidth="1.4" />
          <path d={`M10 12 L${half - 6} 40 M10 26 L${half - 12} 50`} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x={half - 2} y="54" width="2" height="16" fill={p.brass} />
        </motion.g>
        <motion.g initial={false} style={{ originX: 1 }} animate={{ scaleX: open ? 0.14 : 1 }} transition={tr}>
          <rect x={3 + half} y="3" width={half} height="109" fill="#BFD3DA" opacity="0.4" stroke={p.brass} strokeWidth="1.4" />
          <path d={`M${half + 10} 14 L${W - 10} 44`} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x={half + 6} y="54" width="2" height="16" fill={p.brass} />
        </motion.g>
        <motion.g initial={false} animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.4 }}>
          <Padlock x={W / 2} y={60} color={p.brass} />
        </motion.g>
        <SignPlate x={W / 2 - 24} y="-14" width={48} text="04 · ROOFTOP" fill={p.brass} color="#22223B" />
      </OnWallR>
    </g>
  );
}

/* -------------------------------- room ------------------------------- */

export default function Room3Gallery(props) {
  const p = props.palette;
  const data = Object.fromEntries(props.room.objects.map((o) => [o.id, o]));
  const years = (data.timeline?.entries ?? []).map((e) => String(e.period ?? '').slice(0, 4));
  const slideTitle = data.projector?.entries?.[0]?.title;

  const objects = [
    { id: 'trophy-cabinet', approach: [1, 6], ring: [1.3, 6.05], labelAt: [0.4, 6.0, 148], depth: 0.4 + 6.05, node: <TrophyCabinet p={p} /> },
    { id: 'projector', approach: [3, 1], ring: [3.3, 1.05], labelAt: [3.2, 0, 152], depth: -10, node: <ProjectorScreen p={p} slideTitle={slideTitle} /> },
    { id: 'timeline', approach: [1, 2], ring: [1.15, 2.4], labelAt: [0, 2.4, 150], depth: -10, node: <Timeline p={p} years={years} /> },
  ];
  const decor = [
    { depth: 8.75, node: <Bench p={p} /> },
    { depth: 12.95, node: <Sculpture p={p} /> },
    { depth: 13, node: <Plant gx={7.5} gy={5.5} scale={1.35} variant="tall" pot={p.ink} leaf={p.plant} /> },
  ];
  const exit = { tile: [6, 0], depth: -5, labelAt: [6.6, 0, 132], render: (open) => <GlassDoors open={open} p={p} /> };

  const beam = (
    <g>
      <polygon
        points={pts([iso(3.27, 2.8, 142), iso(1.4, 0.03, 136), iso(5.0, 0.03, 136), iso(5.0, 0.03, 56), iso(1.4, 0.03, 56)])}
        fill="#FFF4D6"
        opacity="0.09"
      />
      <Projector />
    </g>
  );

  return (
    <RoomStage
      {...props}
      layout={LAYOUT}
      backdrop={<Backdrop p={p} />}
      floorDecor={<FloorDecor p={p} />}
      foreground={beam}
      objects={objects}
      decor={decor}
      exit={exit}
    />
  );
}
