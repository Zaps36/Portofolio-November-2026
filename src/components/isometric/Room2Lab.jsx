import { motion } from 'framer-motion';
import RoomStage from './RoomStage';
import { Box, FloorQuad, Mug, OnFloor, OnWallL, OnWallR, Padlock, Plant, RoomWalls, Shadow, SignPlate, lineXY } from './primitives';
import { iso, pts, seeded, shade, u } from '../../lib/iso';

/* Room 02: The Lab. Daylight, sage, slate blue. */

const LAYOUT = {
  spawn: [2, 6],
  blocked: ['1,0', '2,0', '3,0', '4,0', '1,1', '2,1', '3,1', '4,1', '5,0', '6,0', '7,0', '0,7', '7,6'],
};

const MONO = 'JetBrains Mono, monospace';

/* ------------------------------ objects ------------------------------ */

function Whiteboard({ p }) {
  const W = u(3.4);
  const box = (x, y, w, label) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height="14" fill="none" stroke={p.accent} strokeWidth="1.1" rx="1.5" />
      <text x={x + w / 2} y={y + 9.2} textAnchor="middle" fontFamily={MONO} fontSize="5.4" fill={p.accent} fontWeight="700">
        {label}
      </text>
    </g>
  );
  return (
    <g>
      <OnWallL gy={4.4} z={128}>
        <rect x="-1" y="1" width={W + 4} height="82" fill="#000" opacity="0.06" />
        <rect x="-2" y="-2" width={W + 4} height="82" fill="#AEB8B6" />
        <rect x="0" y="0" width={W} height="78" fill="#FCFDFC" />
        <text x="7" y="11" fontFamily={MONO} fontSize="5.2" fill={p.ink} letterSpacing="0.5">
          PROBLEM → PROCESS
        </text>
        <path d="M7 14 q20 2 46 0" stroke={p.ink} strokeWidth="0.6" fill="none" />
        {box(7, 24, 27, 'DEFINE')}
        {box(46, 24, 27, 'SKETCH')}
        {box(85, 24, 27, 'BUILD')}
        {box(66, 52, 27, 'TEST')}
        <path d="M34 31 H45 M42 28.5 L45 31 L42 33.5" stroke={p.ink} strokeWidth="0.8" fill="none" />
        <path d="M73 31 H84 M81 28.5 L84 31 L81 33.5" stroke={p.ink} strokeWidth="0.8" fill="none" />
        <path d="M98 38 Q98 58 93 59 M95.5 55.5 L93 59 L96.5 60.5" stroke={p.ink} strokeWidth="0.8" fill="none" />
        {/* the loop that matters */}
        <path d="M66 59 Q50 62 54 39 M51.5 42 L54 38.5 L56.8 41.6" stroke="#C8553D" strokeWidth="0.9" fill="none" />
        <text x="22" y="62" fontFamily={MONO} fontSize="4.4" fill="#C8553D">
          iterate!
        </text>
        <path d="M8 72 q5 -3 10 0 t10 0 t10 0" stroke={p.soft} strokeWidth="0.8" fill="none" />
        <g transform="rotate(5 108 62)">
          <rect x="100" y="54" width="14" height="14" fill="#F2E3A6" />
          <path d="M102.5 59 h9 M102.5 62 h7" stroke="#8C7A3C" strokeWidth="0.6" />
        </g>
      </OnWallL>
      <Box x={0} y={1.05} w={0.16} d={3.3} z={47} h={3} color="#AEB8B6" />
      <Box x={0.03} y={1.6} w={0.08} d={0.28} z={50} h={2.4} color={p.accent} />
      <Box x={0.03} y={2.0} w={0.08} d={0.28} z={50} h={2.4} color="#C8553D" />
      <Box x={0.03} y={3.6} w={0.1} d={0.36} z={50} h={4} color="#F4F7F6" />
    </g>
  );
}

function MonitorDesk({ p }) {
  const panel = '#2B3A4A';
  const screenW = u(0.9);
  const codeLines = [
    [3, 4, 14, '#CFE0DC'],
    [6, 8, 18, '#84A59D'],
    [6, 12, 10, '#CFE0DC'],
    [9, 16, 16, '#E8C07D'],
    [9, 20, 8, '#CFE0DC'],
    [6, 24, 20, '#84A59D'],
    [3, 28, 12, '#CFE0DC'],
  ];
  return (
    <g>
      <Shadow x={1.6} y={0.05} w={3} d={1.15} />
      {/* cables hanging behind, coiled on the floor */}
      <path d={`M${iso(2.4, 0.1, 50).join(' ')} Q${iso(2.3, 0.15, 10).join(' ')} ${iso(2.7, 0.3, 0).join(' ')}`} stroke="#1F2A36" strokeWidth="1.2" fill="none" />
      <path d={`M${iso(3.6, 0.1, 50).join(' ')} Q${iso(3.8, 0.2, 8).join(' ')} ${iso(3.1, 0.35, 0).join(' ')}`} stroke="#3D5A80" strokeWidth="1.2" fill="none" />
      <ellipse cx={iso(2.9, 0.35)[0]} cy={iso(2.9, 0.35)[1]} rx="7" ry="3" fill="none" stroke="#1F2A36" strokeWidth="1" />
      <Box x={2.6} y={0.18} w={0.55} d={0.14} h={3} color="#F4F7F6" />
      {/* frame */}
      <Box x={1.7} y={0.1} w={0.08} d={1.0} h={50} color={p.accent} />
      <Box x={4.42} y={0.1} w={0.08} d={1.0} h={50} color={p.accent} />
      <Box x={1.7} y={0.1} w={2.8} d={0.06} z={18} h={4} color={p.accent} />
      <Box x={1.6} y={0.05} w={3} d={1.15} z={50} h={4} color={p.wood} />
      {/* notebook */}
      <OnFloor gx={1.72} gy={0.55} z={54.2}>
        <rect x="0" y="0" width="13" height="17" fill={p.accent} transform="rotate(-12 6 8)" />
        <rect x="10" y="0" width="1.2" height="17" fill="#F4F7F6" opacity="0.7" transform="rotate(-12 6 8)" />
      </OnFloor>
      {/* monitor 1: code */}
      <Box x={2.25} y={0.2} w={0.4} d={0.3} z={54} h={2} color={panel} />
      <Box x={2.4} y={0.28} w={0.1} d={0.08} z={56} h={12} color={panel} />
      <Box x={1.95} y={0.25} w={1.0} d={0.07} z={66} h={40} color={panel} />
      <OnWallR gx={2.0} gy={0.32} z={103}>
        <rect x="0" y="0" width={screenW} height="34" fill="#3D5A80" />
        {codeLines.map(([x, y, w, c], i) => (
          <rect key={i} x={x} y={y} width={w} height="1.6" fill={c} />
        ))}
        <motion.rect x="16" y="28" width="2.2" height="2.4" fill="#F4F7F6" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
      </OnWallR>
      {/* monitor 2: charts */}
      <Box x={3.35} y={0.2} w={0.4} d={0.3} z={54} h={2} color={panel} />
      <Box x={3.5} y={0.28} w={0.1} d={0.08} z={56} h={12} color={panel} />
      <Box x={3.05} y={0.25} w={1.0} d={0.07} z={66} h={40} color={panel} />
      <OnWallR gx={3.1} gy={0.32} z={103}>
        <rect x="0" y="0" width={screenW} height="34" fill="#F4F7F6" />
        {[8, 14, 11, 20, 17, 25].map((h, i) => (
          <rect key={i} x={3 + i * 4.6} y={30 - h} width="3.2" height={h} fill={i === 5 ? '#C8553D' : p.soft} />
        ))}
        <polyline points="3,18 8,14 13,16 18,9 23,11 29,5" fill="none" stroke="#3D5A80" strokeWidth="0.9" />
        <rect x="2" y="2" width="12" height="2" fill="#3D5A80" />
      </OnWallR>
      {/* hackathon lanyard hanging off monitor 2 */}
      <path d={`M${iso(4.02, 0.33, 105).join(' ')} Q${iso(4.25, 0.36, 92).join(' ')} ${iso(4.12, 0.36, 82).join(' ')}`} stroke="#C8553D" strokeWidth="0.9" fill="none" />
      <OnWallR gx={4.05} gy={0.38} z={83}>
        <rect x="0" y="0" width="9" height="12" fill="#FBFCFC" stroke="#1F2A36" strokeWidth="0.4" />
        <rect x="0" y="0" width="9" height="3" fill="#C8553D" />
        <text x="4.5" y="8.6" textAnchor="middle" fontFamily={MONO} fontSize="2.8" fill="#1F2A36">
          HACK
        </text>
      </OnWallR>
      {/* keyboard + mouse */}
      <Box x={2.4} y={0.62} w={1.0} d={0.28} z={54} h={2} color="#E6ECEA" />
      <OnFloor gx={2.43} gy={0.65} z={56.1}>
        {[0, 1, 2].map((r) =>
          Array.from({ length: 10 }, (_, c) => <rect key={`${r}${c}`} x={1 + c * 3.4} y={1 + r * 2.8} width="2.6" height="2" fill="#AEB8B6" />),
        )}
      </OnFloor>
      <Box x={3.6} y={0.7} w={0.12} d={0.18} z={54} h={2.5} color="#E6ECEA" />
      <Mug gx={4.22} gy={0.78} z={54} fill={p.soft} />
    </g>
  );
}

function Toolbox({ p }) {
  const W = u(2.1);
  const holes = [];
  for (let r = 0; r < 8; r += 1) for (let c = 0; c < 10; c += 1) holes.push([4 + c * 7.4, 4 + r * 8]);
  return (
    <g>
      {/* pegboard */}
      <OnWallR gx={5.4} z={136}>
        <rect x="1.5" y="1.5" width={W} height="66" fill="#000" opacity="0.07" />
        <rect x="0" y="0" width={W} height="66" fill="#E3D7BF" />
        {holes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="0.7" fill="#B7A88C" />
        ))}
        {/* wrench */}
        <path d="M10 10 a4 4 0 1 0 4 6 L26 34 l3 -2 L17 14 a4 4 0 0 0 -7 -4 Z" fill={p.accent} />
        {/* hammer */}
        <rect x="36" y="12" width="2.6" height="26" fill="#A99373" />
        <rect x="31" y="9" width="12" height="5" fill="#1F2A36" />
        {/* screwdrivers */}
        <rect x="50" y="8" width="3" height="10" rx="1" fill="#C8553D" />
        <rect x="51" y="18" width="1" height="12" fill="#6b7680" />
        <rect x="57" y="8" width="3" height="10" rx="1" fill={p.soft} />
        <rect x="58" y="18" width="1" height="10" fill="#6b7680" />
        {/* coil of wire + ruler */}
        <circle cx="62" cy="48" r="7" fill="none" stroke="#C8553D" strokeWidth="1.6" />
        <circle cx="62" cy="48" r="4.4" fill="none" stroke="#C8553D" strokeWidth="1.2" />
        <rect x="8" y="44" width="36" height="6" fill="#E8C07D" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={10 + i * 4} y="44" width="0.6" height={i % 2 ? 2 : 3.4} fill="#6b5a32" />
        ))}
        <rect x="10" y="56" width="22" height="7" fill="#1F2A36" />
        <text x="21" y="61.4" textAnchor="middle" fontFamily={MONO} fontSize="4.4" fill="#F4F7F6">
          STACK
        </text>
      </OnWallR>
      <Shadow x={5.5} y={0.15} w={1.7} d={0.85} />
      <Box x={5.5} y={0.15} w={1.7} d={0.85} z={5} h={45} color={p.accent} />
      <OnWallR gx={5.5} gy={1.0} z={50}>
        {[3, 15, 28].map((y, i) => (
          <g key={y}>
            <rect x="3" y={y} width={u(1.7) - 6} height={i === 2 ? 14 : 10} fill={shade(p.accent, 0.12)} />
            <rect x={u(0.85) - 7} y={y + 3.4} width="14" height="2.2" rx="1" fill="#D8E2E0" />
          </g>
        ))}
      </OnWallR>
      {[
        [5.6, 1.0],
        [7.1, 1.0],
        [7.15, 0.2],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={iso(x, y, 2.5)[0]} cy={iso(x, y, 2.5)[1]} rx="2.6" ry="2.6" fill="#1F2A36" />
      ))}
      {/* open carry box on top */}
      <Box x={5.7} y={0.3} w={1.0} d={0.5} z={50} h={12} color={p.soft} />
      <path d={`M${iso(6.0, 0.55, 62).join(' ')} Q${iso(6.2, 0.55, 74).join(' ')} ${iso(6.4, 0.55, 62).join(' ')}`} stroke="#1F2A36" strokeWidth="1.4" fill="none" />
      <line {...lineXY(iso(5.85, 0.5, 62), iso(5.8, 0.45, 72))} stroke="#C8553D" strokeWidth="1.8" strokeLinecap="round" />
      <line {...lineXY(iso(6.55, 0.5, 62), iso(6.62, 0.45, 70))} stroke="#1F2A36" strokeWidth="1.6" strokeLinecap="round" />
      {/* hammer lying on the chest */}
      <OnFloor gx={6.82} gy={0.3} z={50.2}>
        <rect x="2" y="3" width="3" height="18" fill="#A99373" />
        <rect x="-1" y="0" width="9" height="5" fill="#1F2A36" />
      </OnFloor>
    </g>
  );
}

/* ------------------------------- decor ------------------------------- */

function OfficeChair({ p }) {
  const [cx, cy] = iso(3.15, 1.65);
  return (
    <g>
      <ellipse cx={cx + 2} cy={cy + 1} rx="14" ry="6" fill="#000" opacity="0.08" />
      {[0, 72, 144, 216, 288].map((a) => (
        <line key={a} x1={cx} y1={cy - 3} x2={cx + Math.cos((a * Math.PI) / 180) * 11} y2={cy - 3 + Math.sin((a * Math.PI) / 180) * 5.5} stroke="#1F2A36" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <Box x={3.1} y={1.6} w={0.1} d={0.1} z={3} h={24} color="#1F2A36" />
      <Box x={2.85} y={1.35} w={0.6} d={0.6} z={26} h={5} color={p.accent} />
      <Box x={2.85} y={1.86} w={0.6} d={0.09} z={33} h={26} color={p.accent} />
    </g>
  );
}

function PrototypeShelf({ p }) {
  return (
    <g>
      <Box x={0} y={5.3} w={0.42} d={2.1} z={96} h={3} color={p.woodDark} />
      <Box x={0.05} y={6.7} w={0.28} d={0.3} z={99} h={14} color={p.accent} />
      <Box x={0.08} y={6.74} w={0.22} d={0.22} z={113} h={8} color={p.soft} />
      <circle cx={iso(0.19, 6.85, 125)[0]} cy={iso(0.19, 6.85, 125)[1]} r="1.6" fill="#C8553D" />
      <Box x={0.07} y={6.1} w={0.25} d={0.25} z={99} h={10} color="#E8C07D" />
      <Box x={0.07} y={5.55} w={0.3} d={0.3} z={99} h={6} color="#F4F7F6" />
      <Plant gx={0.2} gy={5.75} z={105} scale={0.5} variant="leafy" pot="#F4F7F6" leaf={p.plant} />
      {/* poster */}
      <OnWallL gy={7.5} z={84}>
        <rect x="0" y="0" width="34" height="42" fill="#FBFCFC" />
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1="4" y1={6 + i * 6} x2="30" y2={6 + i * 6} stroke={p.soft} strokeWidth="0.4" />
        ))}
        <circle cx="17" cy="18" r="8" fill="none" stroke={p.accent} strokeWidth="1.2" />
        <path d="M11 24 L23 12" stroke="#C8553D" strokeWidth="1" />
        <text x="4" y="38" fontFamily={MONO} fontSize="4.6" fill={p.ink}>
          v0.1 · beta
        </text>
      </OnWallL>
    </g>
  );
}

function CardboardBox() {
  return (
    <g>
      <Shadow x={7.1} y={6.4} w={0.7} d={0.7} />
      <Box x={7.1} y={6.4} w={0.7} d={0.7} h={22} color="#C9A97A" />
      <FloorQuad x={7.4} y={6.4} w={0.1} d={0.7} z={22} fill="#E8D7B4" />
      <Box x={7.2} y={6.5} w={0.45} d={0.45} z={22} h={10} color="#D9BE90" />
      <OnWallR gx={7.2} gy={6.95} z={30}>
        <text x="2" y="6" fontFamily={MONO} fontSize="3.4" fill="#6b5233">
          PROTO
        </text>
      </OnWallR>
    </g>
  );
}

/* ------------------------------ backdrop ----------------------------- */

function Backdrop({ p }) {
  const N = 8;
  const pend = iso(3.1, 0.6, 150);
  return (
    <g pointerEvents="none">
      <RoomWalls p={p} />
      {/* sage wainscot */}
      <polygon points={pts([iso(0, 0, 7), iso(0, N, 7), iso(0, N, 44), iso(0, 0, 44)])} fill={shade(p.soft, 0.38)} />
      <polygon points={pts([iso(0, 0, 7), iso(N, 0, 7), iso(N, 0, 44), iso(0, 0, 44)])} fill={shade(p.soft, 0.48)} />
      <line {...lineXY(iso(0, 0, 44), iso(0, N, 44))} stroke={p.soft} strokeWidth="1.4" />
      <line {...lineXY(iso(0, 0, 44), iso(N, 0, 44))} stroke={p.soft} strokeWidth="1.4" />
      {/* sticky notes above the desk */}
      <OnWallR gx={1.85} z={136}>
        {[
          [0, 0, -5, '#F2E3A6'],
          [14, 3, 4, '#B5C9C4'],
          [28, -1, -2, '#F2E3A6'],
          [44, 4, 6, '#E8C0B4'],
          [60, 0, -4, '#B5C9C4'],
          [76, 2, 3, '#F2E3A6'],
        ].map(([x, y, r, c], i) => (
          <g key={i} transform={`rotate(${r} ${x + 5} ${y + 5})`}>
            <rect x={x} y={y} width="10" height="10" fill={c} />
            <rect x={x + 2} y={y + 3} width="6" height="0.7" fill="#5b5b4a" opacity="0.5" />
            <rect x={x + 2} y={y + 5.5} width="4" height="0.7" fill="#5b5b4a" opacity="0.5" />
          </g>
        ))}
      </OnWallR>
      {/* clock */}
      <OnWallR gx={4.6} z={146}>
        <circle cx="9" cy="9" r="9" fill="#FBFCFC" stroke={p.accent} strokeWidth="1.5" />
        <line x1="9" y1="9" x2="9" y2="3.5" stroke={p.ink} strokeWidth="1" />
        <line x1="9" y1="9" x2="13" y2="9" stroke={p.ink} strokeWidth="0.9" />
      </OnWallR>
      {/* pendant lamp */}
      <line x1={pend[0]} y1="0" x2={pend[0]} y2={pend[1] - 8} stroke={p.ink} strokeWidth="0.8" />
      <path d={`M${pend[0] - 11} ${pend[1]} Q${pend[0]} ${pend[1] - 16} ${pend[0] + 11} ${pend[1]} Z`} fill={p.soft} />
      <ellipse cx={pend[0]} cy={pend[1]} rx="11" ry="2.4" fill={shade(p.soft, -0.2)} />
      <ellipse cx={pend[0]} cy={pend[1] + 0.4} rx="4" ry="1.3" fill="#FFF6DA" />
    </g>
  );
}

function FloorDecor({ p }) {
  const rnd = seeded(5);
  const flecks = Array.from({ length: 26 }, () => [rnd() * 8, rnd() * 8]);
  return (
    <g>
      {flecks.map(([x, y], i) => (
        <circle key={i} cx={iso(x, y)[0]} cy={iso(x, y)[1]} r="0.6" fill={p.floorEdge} opacity="0.5" />
      ))}
      {/* anti-fatigue mat by the desk */}
      <FloorQuad x={2.2} y={1.35} w={1.9} d={1.3} fill={p.soft} opacity="0.55" />
      {/* tape marks on the floor */}
      <FloorQuad x={6.9} y={3.05} w={0.9} d={0.08} fill="#E8C07D" />
      <FloorQuad x={6.9} y={3.87} w={0.9} d={0.08} fill="#E8C07D" />
    </g>
  );
}

/* ------------------------------- bridge ------------------------------ */

function Bridge({ open, p }) {
  const planks = Array.from({ length: 8 }, (_, i) => 8 + i * 0.3);
  const slate = p.accent;
  return (
    <g>
      {/* far platform + Monument-Valley-like arch */}
      <motion.g initial={false} animate={{ opacity: open ? 1 : 0.55 }} transition={{ duration: 0.8 }}>
        <Box x={10.4} y={2.7} w={1.1} d={1.6} z={-22} h={22} color={shade(slate, 0.5)} />
        <polygon
          points={pts([iso(10.75, 3.05, 0), iso(10.75, 3.95, 0), iso(10.75, 3.95, 56), iso(10.75, 3.05, 56)])}
          fill={open ? '#F2E9E4' : '#1F2A36'}
          opacity={open ? 1 : 0.35}
        />
        {open && <polygon points={pts([iso(10.75, 3.05, 0), iso(10.75, 3.95, 0), iso(10.75, 3.95, 10), iso(10.75, 3.05, 10)])} fill="#E2D3CB" />}
        <Box x={10.62} y={2.82} w={0.26} d={0.23} h={60} color={slate} />
        <Box x={10.62} y={3.95} w={0.26} d={0.23} h={60} color={slate} />
        <Box x={10.62} y={2.82} w={0.26} d={1.36} z={60} h={9} color={shade(slate, 0.1)} />
        <OnWallL gx={10.88} gy={4.12} z={78}>
          <SignPlate x={2} y={0} text="03 · GALLERY" fill={p.ink} />
        </OnWallL>
      </motion.g>
      {/* planks fall into place one by one */}
      {planks.map((x, i) => (
        <motion.g
          key={i}
          initial={false}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : -14 }}
          transition={{ duration: 0.35, delay: open ? 0.15 + i * 0.08 : 0, ease: 'easeOut' }}
        >
          <Box x={x} y={3.08} w={0.27} d={0.84} z={-4} h={4} color={i % 2 ? p.wood : shade(p.wood, -0.05)} />
        </motion.g>
      ))}
      {/* rope rails draw themselves */}
      {[3.08, 3.92].map((y) => (
        <motion.path
          key={y}
          d={`M${iso(8, y, 20).join(' ')} Q${iso(9.2, y, 8).join(' ')} ${iso(10.4, y, 20).join(' ')}`}
          fill="none"
          stroke={p.ink}
          strokeWidth="0.8"
          initial={false}
          animate={{ pathLength: open ? 1 : 0, opacity: open ? 0.7 : 0 }}
          transition={{ duration: 0.8, delay: open ? 0.6 : 0 }}
        />
      ))}
      {[3.08, 3.92].map((y) => (
        <Box key={y} x={7.92} y={y - 0.04} w={0.08} d={0.08} h={22} color={p.ink} />
      ))}
      {!open && (
        <OnWallL gx={8.02} gy={3.75} z={34}>
          <Padlock x={0} y={0} color={p.ink} />
        </OnWallL>
      )}
      {/* invisible hit area so the gap is easy to click */}
      <polygon points={pts([iso(8, 2.9), iso(11.4, 2.9), iso(11.4, 4.2), iso(8, 4.2)])} fill="transparent" />
    </g>
  );
}

/* -------------------------------- room ------------------------------- */

export default function Room2Lab(props) {
  const p = props.palette;
  const objects = [
    { id: 'whiteboard', approach: [1, 3], ring: [1.2, 2.75], labelAt: [0.1, 2.7, 140], depth: -10, node: <Whiteboard p={p} /> },
    { id: 'dual-monitor', approach: [3, 2], ring: [3.6, 2.35], labelAt: [3.0, 0.3, 118], depth: 3.7, node: <MonitorDesk p={p} /> },
    { id: 'toolbox', approach: [6, 1], ring: [6.35, 1.4], labelAt: [6.4, 0, 146], depth: 6.9, node: <Toolbox p={p} /> },
  ];
  const decor = [
    { depth: 4.95, node: <OfficeChair p={p} /> },
    { depth: -9, node: <PrototypeShelf p={p} /> },
    { depth: 8, node: <Plant gx={0.5} gy={7.5} scale={1.3} variant="leafy" pot="#F4F7F6" leaf={p.plant} /> },
    { depth: 14.2, node: <CardboardBox /> },
  ];
  const exit = { tile: [7, 3], depth: 20, labelAt: [9.6, 3.5, 74], render: (open) => <Bridge open={open} p={p} /> };

  return (
    <RoomStage
      {...props}
      layout={LAYOUT}
      backdrop={<Backdrop p={p} />}
      floorDecor={<FloorDecor p={p} />}
      objects={objects}
      decor={decor}
      exit={exit}
    />
  );
}
