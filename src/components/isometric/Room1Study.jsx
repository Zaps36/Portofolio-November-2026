import { motion } from 'framer-motion';
import RoomStage from './RoomStage';
import { Box, FloorQuad, Mug, OnFloor, OnWallL, OnWallR, Padlock, Plant, Pot, RoomWalls, Shadow, SignPlate } from './primitives';
import { iso, pathD, pts, seeded, shade, u } from '../../lib/iso';

/* Room 01: The Study Corner. Morning light, oak, terracotta. */

const LAYOUT = {
  spawn: [4, 6],
  blocked: ['0,0', '0,4', '0,5', '0,6', '0,7', '1,7', '1,0', '2,0', '3,0', '1,1', '2,1', '3,1'],
};

const BOOK_COLORS = ['#BC6C25', '#8C5A3C', '#E9C9A6', '#6B705C', '#D9A441', '#3D405B', '#A44A3F', '#F2E8CF', '#9C6644'];

function bookRow(seed, start, end) {
  const rnd = seeded(seed);
  const out = [];
  let x = start;
  while (x < end) {
    const w = 3.6 + rnd() * 3.8;
    if (x + w > end) break;
    out.push({ x, w, h: 15 + rnd() * 8, c: BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)] });
    x += w + 0.35;
  }
  return out;
}

function Books({ list, base }) {
  return list.map((b, i) => (
    <g key={i}>
      <rect x={b.x} y={-base - b.h} width={b.w} height={b.h} fill={b.c} />
      <rect x={b.x + b.w * 0.15} y={-base - b.h + 3} width={b.w * 0.7} height="1.2" fill="#fff" opacity="0.35" />
      <rect x={b.x + b.w - 1} y={-base - b.h} width="1" height={b.h} fill="#000" opacity="0.12" />
    </g>
  ));
}

/* ------------------------------ objects ------------------------------ */

function Bookshelf({ p }) {
  const W = u(2.5);
  const inner = shade(p.woodDark, -0.38);
  const shelves = [4, 34, 64, 94];
  const row0 = bookRow(11, 4, W - 4);
  const row1 = bookRow(23, 4, 52);
  const row2 = bookRow(37, 4, 40);
  const row3 = bookRow(53, 30, W - 6);
  return (
    <g>
      <Shadow x={0} y={4.7} w={0.75} d={2.5} />
      <Box x={0} y={4.7} w={0.75} d={2.5} h={124} color={p.woodDark} />
      <OnWallL gy={7.2} gx={0.75} z={0}>
        <rect x="3" y="-120" width={W - 6} height="116" fill={inner} />
        {shelves.map((s) => (
          <rect key={s} x="0" y={-s - 4} width={W} height="4" fill={shade(p.wood, -0.08)} />
        ))}
        <Books list={row0} base={8} />
        <Books list={row1} base={38} />
        {/* a lazy horizontal stack */}
        <rect x="56" y="-42" width="24" height="4" fill="#3D405B" />
        <rect x="58" y="-46.2" width="21" height="4.2" fill="#E9C9A6" />
        <rect x="55" y="-50" width="23" height="3.8" fill="#A44A3F" />
        <Books list={row2} base={68} />
        {/* the one that always leans */}
        <rect x="41.5" y="-89" width="5" height="21" fill="#6B705C" transform="rotate(16 46.5 -68)" />
        {/* tiny framed photo */}
        <rect x="60" y="-88" width="14" height="18" fill="#F2E8CF" />
        <rect x="62" y="-86" width="10" height="11" fill="#C7D3C0" />
        <circle cx="67" cy="-82" r="2" fill="#F2C57C" />
        <rect x="8" y="-112" width="16" height="14" fill="#F2E8CF" opacity="0.9" />
        <path d="M10 -104 h12 M10 -101 h9" stroke="#8C5A3C" strokeWidth="0.8" />
        <Books list={row3} base={98} />
      </OnWallL>
      {/* uneven stack on top */}
      <Box x={0.12} y={5.0} w={0.5} d={0.55} z={124} h={5} color="#3D405B" />
      <Box x={0.17} y={4.96} w={0.45} d={0.5} z={129} h={4} color="#E9C9A6" />
      <Box x={0.09} y={5.06} w={0.52} d={0.56} z={133} h={5} color="#BC6C25" />
      <Plant gx={0.4} gy={6.6} z={124} scale={0.72} variant="hanging" pot={p.accent} leaf={p.plant} />
    </g>
  );
}

function Laptop() {
  const body = '#D9D0C1';
  const q = [iso(1.75, 0.45, 60), iso(2.6, 0.45, 60), iso(2.6, 0.27, 98), iso(1.75, 0.27, 98)];
  const at = (s, t) => {
    const b = [q[0][0] + (q[1][0] - q[0][0]) * s, q[0][1] + (q[1][1] - q[0][1]) * s];
    const tp = [q[3][0] + (q[2][0] - q[3][0]) * s, q[3][1] + (q[2][1] - q[3][1]) * s];
    return [b[0] + (tp[0] - b[0]) * t, b[1] + (tp[1] - b[1]) * t];
  };
  const lines = [
    [0.12, 0.5, 0.82, '#E9C46A'],
    [0.18, 0.7, 0.72, '#A7C4A0'],
    [0.18, 0.55, 0.62, '#E9C46A'],
    [0.24, 0.8, 0.52, '#F2E8CF'],
    [0.24, 0.6, 0.42, '#A7C4A0'],
    [0.12, 0.4, 0.32, '#E9C46A'],
  ];
  const cursor = [at(0.44, 0.3), at(0.5, 0.3), at(0.5, 0.22), at(0.44, 0.22)];
  return (
    <g>
      <Box x={1.75} y={0.45} w={0.85} d={0.55} z={57} h={3} color={body} />
      <OnFloor gx={1.8} gy={0.5} z={60}>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3, 4, 5, 6].map((c) => (
            <rect key={`${r}-${c}`} x={1.5 + c * 3.9} y={1.5 + r * 3.6} width="3.1" height="2.8" fill="#8F8678" opacity="0.7" />
          )),
        )}
        <rect x="9" y="13" width="10" height="4.5" fill="#BEB4A4" />
      </OnFloor>
      <polygon points={pts(q)} fill={body} stroke="#1b1712" strokeOpacity="0.2" strokeWidth="0.6" />
      <polygon points={pts([at(0.07, 0.1), at(0.93, 0.1), at(0.93, 0.9), at(0.07, 0.9)])} fill="#2E3B33" />
      {lines.map(([s0, s1, t, c], i) => (
        <line key={i} x1={at(s0, t)[0]} y1={at(s0, t)[1]} x2={at(s1, t)[0]} y2={at(s1, t)[1]} stroke={c} strokeWidth="1.2" />
      ))}
      <motion.polygon points={pts(cursor)} fill="#E9C46A" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 1] }} />
      {/* a sticker on the bezel */}
      <circle cx={at(0.88, 0.04)[0]} cy={at(0.88, 0.04)[1] - 1} r="1.6" fill="#BC6C25" />
    </g>
  );
}

function Pinboard({ p }) {
  const W = u(1.7);
  const rnd = seeded(7);
  const speckles = Array.from({ length: 40 }, () => [3 + rnd() * (W - 6), 3 + rnd() * 52]);
  const cards = [
    { x: 6, y: 6, w: 18, h: 13, r: -4, f: '#FFFDF7', lines: 3 },
    { x: 28, y: 5, w: 16, h: 20, r: 3, f: '#E9C9A6', ribbon: true },
    { x: 47, y: 8, w: 10, h: 10, r: -7, f: p.accent },
    { x: 7, y: 26, w: 15, h: 18, r: 5, f: '#FFFFFF', photo: true },
    { x: 27, y: 31, w: 21, h: 13, r: -2, f: '#F2E8CF', lines: 2 },
    { x: 49, y: 30, w: 8, h: 17, r: 8, f: '#6B705C' },
  ];
  const pins = cards.map((c) => [c.x + c.w / 2, c.y + 1.6]);
  return (
    <OnWallR gx={4.0} z={124}>
      <rect x="1.5" y="1.5" width={W} height="58" fill="#000" opacity="0.08" />
      <rect x="0" y="0" width={W} height="58" fill={p.woodDark} />
      <rect x="2.5" y="2.5" width={W - 5} height="53" fill="#C99D6E" />
      {speckles.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.45" fill="#8C6239" opacity="0.6" />
      ))}
      {cards.map((c, i) => (
        <g key={i} transform={`rotate(${c.r} ${c.x + c.w / 2} ${c.y + c.h / 2})`}>
          <rect x={c.x + 0.8} y={c.y + 0.8} width={c.w} height={c.h} fill="#000" opacity="0.12" />
          <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={c.f} />
          {c.lines &&
            Array.from({ length: c.lines }, (_, k) => (
              <rect key={k} x={c.x + 2.5} y={c.y + 4 + k * 3} width={c.w - 6 - k * 2} height="0.9" fill="#6B4E3A" opacity="0.55" />
            ))}
          {c.ribbon && (
            <>
              <rect x={c.x + 3} y={c.y + 4} width={c.w - 6} height="1" fill="#8C5A3C" />
              <rect x={c.x + 4} y={c.y + 7} width={c.w - 8} height="0.8" fill="#8C5A3C" opacity="0.6" />
              <circle cx={c.x + c.w / 2} cy={c.y + 13.5} r="2.6" fill="#D9A441" />
              <path d={`M${c.x + c.w / 2 - 1.5} ${c.y + 15.5} l-1 4 M${c.x + c.w / 2 + 1.5} ${c.y + 15.5} l1 4`} stroke="#A44A3F" strokeWidth="1.2" />
            </>
          )}
          {c.photo && (
            <>
              <rect x={c.x + 1.5} y={c.y + 1.5} width={c.w - 3} height={c.h - 6} fill="#9FB3A0" />
              <path d={`M${c.x + 1.5} ${c.y + c.h - 4.5} l4 -5 l3 3 l3 -4 l2.5 6 Z`} fill="#6B705C" />
            </>
          )}
        </g>
      ))}
      <polyline points={pins.map((pt) => pt.join(',')).join(' ')} fill="none" stroke="#A44A3F" strokeWidth="0.6" opacity="0.85" />
      {pins.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill={i % 2 ? '#3D405B' : '#A44A3F'} />
      ))}
    </OnWallR>
  );
}

/* ------------------------------- decor ------------------------------- */

function Desk({ p }) {
  const legs = [
    [1.04, 1.02],
    [3.48, 1.02],
  ];
  const [bx, by] = iso(1.3, 0.32, 57);
  const elbow = [bx - 3, by - 26];
  const head = [bx + 9, by - 37];
  return (
    <g>
      <Shadow x={1} y={0.05} w={2.6} d={1.15} />
      {/* outlet + dangling lamp cord */}
      <OnWallL gy={1.62} z={18}>
        <rect x="0" y="0" width="7" height="9" fill="#F2E8CF" stroke="#1b1712" strokeOpacity="0.2" strokeWidth="0.5" />
        <circle cx="3.5" cy="3" r="0.7" fill="#6b5a48" />
        <circle cx="3.5" cy="6" r="0.7" fill="#6b5a48" />
      </OnWallL>
      {legs.map(([x, y], i) => (
        <Box key={i} x={x} y={y} w={0.09} d={0.09} h={52} color={p.woodDark} />
      ))}
      <Box x={2.82} y={0.12} w={0.72} d={0.98} h={52} color={shade(p.wood, -0.06)} />
      <OnWallR gx={2.82} gy={1.1} z={52}>
        {[3, 20, 37].map((y) => (
          <g key={y}>
            <rect x="2.5" y={y} width={u(0.72) - 5} height="13" fill="none" stroke={p.woodDark} strokeWidth="0.7" />
            <rect x={u(0.36) - 3} y={y + 5.5} width="6" height="1.8" rx="0.9" fill={p.woodDark} />
          </g>
        ))}
      </OnWallR>
      <Box x={1} y={0.05} w={2.6} d={1.15} z={52} h={5} color={p.wood} />
      {/* papers, slightly askew */}
      <OnFloor gx={1.1} gy={0.6} z={57.2}>
        <rect x="0" y="0" width="17" height="12" fill="#FFFDF7" transform="rotate(-9 8 6)" />
        <rect x="3" y="2" width="17" height="12" fill="#F5EEDD" transform="rotate(6 11 8)" />
        <path d="M6 5 h9 M6 8 h7 M6 11 h8" stroke="#8C5A3C" strokeWidth="0.5" opacity="0.6" transform="rotate(6 11 8)" />
      </OnFloor>
      {/* pencil cup */}
      <line {...lineXYPts(iso(3.32, 0.3, 64), iso(3.27, 0.27, 75))} stroke="#D9A441" strokeWidth="1.4" />
      <line {...lineXYPts(iso(3.36, 0.32, 64), iso(3.43, 0.28, 74))} stroke="#3D405B" strokeWidth="1.4" />
      <line {...lineXYPts(iso(3.35, 0.36, 64), iso(3.36, 0.38, 77))} stroke="#A44A3F" strokeWidth="1.2" />
      <Pot gx={3.35} gy={0.33} z={57} r={3.6} h={8} fill="#6B705C" />
      <Mug gx={3.22} gy={0.86} z={57} fill={p.accent} />
      {/* desk lamp */}
      <ellipse cx={bx} cy={by} rx="5.5" ry="2.6" fill="#3D405B" />
      <polyline points={`${bx},${by - 1} ${elbow[0]},${elbow[1]} ${head[0]},${head[1]}`} fill="none" stroke="#3D405B" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx={elbow[0]} cy={elbow[1]} r="1.4" fill="#3D405B" />
      <path d={`M${head[0] - 2} ${head[1] - 3} L${head[0] + 9} ${head[1] + 1} L${head[0] + 5} ${head[1] + 9} Z`} fill={p.accent} />
      <ellipse cx={head[0] + 7} cy={head[1] + 5} rx="2" ry="4" transform={`rotate(-62 ${head[0] + 7} ${head[1] + 5})`} fill="#FFF3D0" />
      <ellipse cx={bx + 18} cy={by + 4} rx="13" ry="5" fill="#FFF3D0" opacity="0.35" />
      {/* cord dangling off the front edge down to the outlet */}
      <path
        d={`M${bx - 1} ${by} Q${iso(1.25, 1.35, 60).join(' ')} ${iso(1.2, 1.26, 31).join(' ')} Q${iso(1.18, 1.34, 0).join(' ')} ${iso(0.6, 1.4, 1).join(' ')} Q${iso(0.1, 1.45, 2).join(' ')} ${iso(0.02, 1.72, 13).join(' ')}`}
        fill="none"
        stroke="#3D405B"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>
  );
}

function lineXYPts([x1, y1], [x2, y2]) {
  return { x1, y1, x2, y2 };
}

function Chair({ p }) {
  const c = shade(p.wood, -0.04);
  return (
    <g>
      <Shadow x={2} y={1.3} w={0.62} d={0.6} opacity={0.1} />
      {[
        [2.02, 1.32],
        [2.54, 1.32],
        [2.02, 1.82],
        [2.54, 1.82],
      ].map(([x, y], i) => (
        <Box key={i} x={x} y={y} w={0.06} d={0.06} h={30} color={p.woodDark} />
      ))}
      <Box x={2} y={1.3} w={0.62} d={0.6} z={30} h={4} color={c} />
      <Box x={2} y={1.82} w={0.62} d={0.08} z={34} h={28} color={c} />
      <OnWallR gx={2} gy={1.9} z={58}>
        <rect x="4" y="3" width={u(0.62) - 8} height="5" fill={p.woodDark} opacity="0.35" />
      </OnWallR>
    </g>
  );
}

function BookStack() {
  return (
    <g>
      <Shadow x={1.15} y={7.2} w={0.6} d={0.45} />
      <Box x={1.15} y={7.2} w={0.6} d={0.45} h={5} color="#3D405B" />
      <Box x={1.2} y={7.17} w={0.52} d={0.44} z={5} h={6} color="#E9C9A6" />
      <Box x={1.1} y={7.25} w={0.58} d={0.42} z={11} h={4} color="#A44A3F" />
      <Box x={1.24} y={7.22} w={0.46} d={0.38} z={15} h={5} color="#6B705C" />
      <Mug gx={1.46} gy={7.4} z={20} fill="#F2E8CF" steam={false} scale={0.85} />
    </g>
  );
}

/* ------------------------------ backdrop ----------------------------- */

function Backdrop({ p }) {
  const winW = u(2.2);
  return (
    <g pointerEvents="none">
      <RoomWalls p={p} />
      {/* window, left wall */}
      <OnWallL gy={3.6} z={136}>
        <rect x="-4" y="-3" width={winW + 8} height="80" fill={p.wallTrim} />
        <rect x="0" y="0" width={winW} height="72" fill="#DCE8EA" />
        <path d={`M0 52 Q20 40 38 48 T${winW} 44 V72 H0 Z`} fill="#B9C9AE" />
        <path d={`M0 60 Q26 54 48 60 T${winW} 58 V72 H0 Z`} fill="#9FB08F" />
        <circle cx={winW - 18} cy="20" r="8" fill="#F8E2B0" />
        <rect x={winW / 2 - 1.2} y="0" width="2.4" height="72" fill={p.wallTrim} />
        <rect x="0" y="34" width={winW} height="2.4" fill={p.wallTrim} />
        {/* curtain */}
        <rect x="-22" y="-8" width={winW + 34} height="2" fill={p.woodDark} />
        <path d="M-18 -6 H-2 V70 Q-6 76 -10 70 Q-14 77 -18 71 Z" fill={p.accent} />
        <path d="M-13 -6 V70 M-7 -6 V71" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
      </OnWallL>
      <Box x={0} y={1.32} w={0.2} d={2.36} z={60} h={3} color={p.wallTrim} />
      <Pot gx={0.1} gy={2.0} z={63} r={3.4} h={6} fill="#E9C9A6" />
      <rect x={iso(0.1, 2.0, 69)[0] - 2} y={iso(0.1, 2.0, 69)[1] - 9} width="4" height="10" rx="2" fill={p.plant} />
      {/* framed print + clock, right wall */}
      <OnWallR gx={0.25} z={128}>
        <rect x="0" y="0" width="22" height="28" fill={p.woodDark} />
        <rect x="2.5" y="2.5" width="17" height="23" fill="#F2E8CF" />
        <path d="M4 22 L9 13 L12 17 L15 11 L18 22 Z" fill="#BC6C25" opacity="0.8" />
        <circle cx="14" cy="8" r="2.4" fill="#D9A441" />
      </OnWallR>
      <OnWallR gx={2.25} z={140}>
        <circle cx="10" cy="10" r="10" fill="#FFFCF7" stroke={p.woodDark} strokeWidth="1.6" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="9.5" y="1.6" width="1" height="2" fill={p.ink} transform={`rotate(${i * 90} 10 10)`} />
        ))}
        <line x1="10" y1="10" x2="10" y2="4.5" stroke={p.ink} strokeWidth="1.1" strokeLinecap="round" />
        <line x1="10" y1="10" x2="14" y2="11.5" stroke={p.ink} strokeWidth="1" strokeLinecap="round" />
      </OnWallR>
    </g>
  );
}

function FloorDecor({ p }) {
  const seams = [];
  for (let i = 0; i < 8; i += 1) {
    const off = (i * 37) % 7;
    seams.push(<line key={`s${i}`} {...lineXYPts(iso(i + 0.5, 0, 0), iso(i + 0.5, 8, 0))} stroke={p.floorLine} strokeWidth="0.5" opacity="0.6" />);
    seams.push(<line key={`c${i}`} {...lineXYPts(iso(i, off + 0.4, 0), iso(i + 0.5, off + 0.4, 0))} stroke={p.floorLine} strokeWidth="0.6" opacity="0.7" />);
  }
  return (
    <g>
      {seams}
      {/* morning light from the window */}
      <polygon points={pts([iso(0, 1.5), iso(0, 3.6), iso(3.6, 4.9), iso(3.6, 2.8)])} fill="#FFF1D0" opacity="0.32" />
      {/* rug */}
      <OnFloor gx={2.4} gy={3.7}>
        <rect x="0" y="0" width={u(3)} height={u(2.3)} fill={p.accent} />
        <rect x="5" y="5" width={u(3) - 10} height={u(2.3) - 10} fill="none" stroke="#F2E8CF" strokeWidth="1.4" />
        <rect x="10" y="10" width={u(3) - 20} height={u(2.3) - 20} fill="none" stroke="#8C4A16" strokeWidth="0.8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${22 + i * 16} ${u(1.15)} l8 -7 l8 7 l-8 7 Z`} fill="#F2E8CF" opacity="0.75" />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <line x1={-4} y1={4 + i * 5.6} x2={0} y2={4 + i * 5.6} stroke="#E9C9A6" strokeWidth="0.8" />
            <line x1={u(3)} y1={4 + i * 5.6} x2={u(3) + 4} y2={5 + i * 5.6} stroke="#E9C9A6" strokeWidth="0.8" />
          </g>
        ))}
      </OnFloor>
      <FloorQuad x={0} y={0} w={8} d={8} fill="none" stroke={p.floorEdge} strokeWidth="0.6" opacity="0.5" />
    </g>
  );
}

/* -------------------------------- door ------------------------------- */

function WoodDoor({ open, p }) {
  const X0 = 6.1;
  const W = 1.3;
  const H = 102;
  const closed = (s, z) => iso(X0 + s * W, 0, z);
  const swung = (s, z) => iso(X0, s * 1.12, z);
  const quad = (fn, s0, s1, z0, z1) => pathD([fn(s0, z0), fn(s1, z0), fn(s1, z1), fn(s0, z1)]);
  const leaf = (s0, s1, z0, z1) => (open ? quad(swung, s0, s1, z0, z1) : quad(closed, s0, s1, z0, z1));
  const tr = { duration: 1.1, ease: [0.65, 0, 0.35, 1] };
  const knobClosed = closed(0.86, 50);
  const knobOpen = swung(0.86, 50);
  return (
    <g>
      <OnWallR gx={6.0} z={110}>
        <rect x="0" y="0" width={u(1.5)} height="110" fill={p.wallTrim} />
        <rect x={u(0.1)} y="8" width={u(1.3)} height="102" fill={open ? '#F4F7F6' : '#3A2E25'} />
        {open && (
          <>
            <rect x={u(0.1)} y="88" width={u(1.3)} height="22" fill="#DCE4E2" />
            <rect x={u(0.1) + 30} y="40" width="8" height="48" fill="#84A59D" />
            <circle cx={u(0.1) + 34} cy="36" r="8" fill="#84A59D" />
          </>
        )}
        <SignPlate x={u(0.28)} y="-14" text="02 · THE LAB" fill={p.ink} />
      </OnWallR>
      <motion.g initial={false} animate={{ opacity: open ? 1 : 0.72 }} transition={tr}>
        <motion.path initial={false} animate={{ d: leaf(0, 1, 0, H) }} transition={tr} fill={p.wood} stroke="#1b1712" strokeOpacity="0.25" strokeWidth="0.6" />
        <motion.path initial={false} animate={{ d: leaf(0.14, 0.86, 58, 92) }} transition={tr} fill={shade(p.wood, -0.1)} />
        <motion.path initial={false} animate={{ d: leaf(0.14, 0.86, 10, 50) }} transition={tr} fill={shade(p.wood, -0.1)} />
        <motion.circle
          initial={false}
          animate={{ cx: open ? knobOpen[0] : knobClosed[0], cy: open ? knobOpen[1] : knobClosed[1] }}
          transition={tr}
          r="2"
          fill="#D9A441"
        />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <OnWallR gx={6.75} z={66}>
          <Padlock x={0} y={0} color={p.ink} />
        </OnWallR>
      </motion.g>
    </g>
  );
}

/* -------------------------------- room ------------------------------- */

export default function Room1Study(props) {
  const p = props.palette;
  const objects = [
    { id: 'bookshelf', approach: [1, 6], ring: [1.25, 6.0], labelAt: [0.4, 6.0, 150], depth: 0.38 + 5.95, node: <Bookshelf p={p} /> },
    { id: 'laptop', approach: [2, 2], ring: [2.5, 2.45], labelAt: [2.2, 0.4, 110], depth: 3.0, node: <Laptop /> },
    { id: 'pinboard', approach: [4, 1], ring: [4.85, 1.0], labelAt: [4.85, 0, 132], depth: -10, node: <Pinboard p={p} /> },
  ];
  const decor = [
    { depth: 2.9, node: <Desk p={p} /> },
    { depth: 3.9, node: <Chair p={p} /> },
    { depth: 8.9, node: <BookStack /> },
    { depth: 1, node: <Plant gx={0.5} gy={0.55} scale={1.25} variant="tall" pot={p.accent} leaf={p.plant} /> },
  ];
  const exit = { tile: [6, 0], depth: -5, labelAt: [6.75, 0, 126], render: (open) => <WoodDoor open={open} p={p} /> };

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
