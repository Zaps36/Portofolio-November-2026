import { motion } from 'framer-motion';
import { GRID, WALL_H, floorMatrix, iso, pts, shade, wallLMatrix, wallRMatrix } from '../../lib/iso';

/**
 * Reusable isometric SVG building blocks.
 * Light comes from the upper-left: top faces are lightest, the face toward
 * the lower-left is the base color, the face toward the lower-right is darkest.
 */
const EDGE = {
  stroke: '#1b1712',
  strokeOpacity: 0.16,
  strokeWidth: 0.6,
  strokeLinejoin: 'round',
};

/** Axis-aligned isometric box. x/y/w/d in grid units, z/h in px. */
export function Box({ x, y, z = 0, w, d, h, color, top, left, right, edge = true, opacity }) {
  const t = top ?? shade(color, 0.14);
  const l = left ?? color;
  const r = right ?? shade(color, -0.14);
  const s = edge ? EDGE : {};
  return (
    <g opacity={opacity}>
      <polygon
        points={pts([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])}
        fill={l}
        {...s}
      />
      <polygon
        points={pts([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])}
        fill={r}
        {...s}
      />
      <polygon
        points={pts([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])}
        fill={t}
        {...s}
      />
    </g>
  );
}

/** Flat quad lying on a horizontal plane. */
export function FloorQuad({ x, y, w, d, z = 0, fill, opacity, ...rest }) {
  return (
    <polygon
      points={pts([iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)])}
      fill={fill}
      opacity={opacity}
      {...rest}
    />
  );
}

/** Soft directional shadow, cast toward the lower-right. */
export function Shadow({ x, y, w, d, z = 0, spread = 0.28, opacity = 0.13, color = '#2a1f14' }) {
  return (
    <polygon
      points={pts([
        iso(x, y, z),
        iso(x + w + spread, y, z),
        iso(x + w + spread, y + d + spread * 0.35, z),
        iso(x, y + d + spread * 0.35, z),
      ])}
      fill={color}
      opacity={opacity}
      pointerEvents="none"
    />
  );
}

/** Children drawn in flat 2D px, mapped onto a plane parallel to the right wall (gy = const). */
export function OnWallR({ gx, z, gy = 0, children, ...rest }) {
  return (
    <g transform={wallRMatrix(gx, z, gy)} {...rest}>
      {children}
    </g>
  );
}

/** Children mapped onto a plane parallel to the left wall (gx = const). Local x runs toward the back. */
export function OnWallL({ gy, z, gx = 0, children, ...rest }) {
  return (
    <g transform={wallLMatrix(gy, z, gx)} {...rest}>
      {children}
    </g>
  );
}

/** Children mapped onto a horizontal plane at height z. */
export function OnFloor({ gx, gy, z = 0, children, ...rest }) {
  return (
    <g transform={floorMatrix(gx, gy, z)} {...rest}>
      {children}
    </g>
  );
}

/** Back walls with thickness caps and a baseboard. */
export function RoomWalls({ p, height = WALL_H, thickness = 0.22, baseboard = 7, capColor }) {
  const N = GRID;
  const T = thickness;
  const H = height;
  const cap = capColor ?? shade(p.wallR, 0.25);
  return (
    <g pointerEvents="none">
      {/* inner faces */}
      <polygon points={pts([iso(0, 0, 0), iso(0, N, 0), iso(0, N, H), iso(0, 0, H)])} fill={p.wallL} />
      <polygon points={pts([iso(0, 0, 0), iso(N, 0, 0), iso(N, 0, H), iso(0, 0, H)])} fill={p.wallR} />
      {/* baseboards */}
      {baseboard > 0 && (
        <>
          <polygon
            points={pts([iso(0, 0, 0), iso(0, N, 0), iso(0, N, baseboard), iso(0, 0, baseboard)])}
            fill={shade(p.wallTrim, -0.08)}
          />
          <polygon
            points={pts([iso(0, 0, 0), iso(N, 0, 0), iso(N, 0, baseboard), iso(0, 0, baseboard)])}
            fill={p.wallTrim}
          />
        </>
      )}
      {/* corner seam */}
      <line {...lineXY(iso(0, 0, 0), iso(0, 0, H))} stroke="#000" strokeOpacity="0.08" />
      {/* wall ends */}
      <polygon points={pts([iso(-T, N, 0), iso(0, N, 0), iso(0, N, H), iso(-T, N, H)])} fill={shade(p.wallL, -0.12)} />
      <polygon points={pts([iso(N, -T, 0), iso(N, 0, 0), iso(N, 0, H), iso(N, -T, H)])} fill={shade(p.wallR, -0.16)} />
      {/* top cap (L-shaped) */}
      <polygon
        points={pts([iso(-T, -T, H), iso(N, -T, H), iso(N, 0, H), iso(0, 0, H), iso(0, N, H), iso(-T, N, H)])}
        fill={cap}
        {...EDGE}
      />
    </g>
  );
}

/** The two visible side faces of the floor slab. */
export function FloorSlab({ p, depth = 16, from = -0.22 }) {
  const N = GRID;
  return (
    <g pointerEvents="none">
      <polygon points={pts([iso(from, N, 0), iso(N, N, 0), iso(N, N, -depth), iso(from, N, -depth)])} fill={p.floorEdge} />
      <polygon
        points={pts([iso(N, from, 0), iso(N, N, 0), iso(N, N, -depth), iso(N, from, -depth)])}
        fill={shade(p.floorEdge, -0.14)}
      />
    </g>
  );
}

/** Simple cylinder-like pot / cup drawn in screen space at a grid point. */
export function Pot({ gx, gy, z = 0, r = 6, h = 10, fill, rim, inner = '#4a3828' }) {
  const [cx, cy] = iso(gx, gy, z);
  const ry = r / 2;
  return (
    <g>
      <path
        d={`M${cx - r} ${cy - h} L${cx - r} ${cy} A${r} ${ry} 0 0 0 ${cx + r} ${cy} L${cx + r} ${cy - h} Z`}
        fill={fill}
      />
      <path d={`M${cx + r * 0.3} ${cy - h} L${cx + r * 0.3} ${cy + ry * 0.95} A${r} ${ry} 0 0 0 ${cx + r} ${cy} L${cx + r} ${cy - h} Z`} fill="#000" opacity="0.1" />
      <ellipse cx={cx} cy={cy - h} rx={r} ry={ry} fill={rim ?? shade(fill, 0.16)} />
      <ellipse cx={cx} cy={cy - h} rx={r * 0.78} ry={ry * 0.72} fill={inner} />
    </g>
  );
}

/** Coffee mug with handle and optional curling steam. */
export function Mug({ gx, gy, z = 0, fill, steam = true, scale = 1 }) {
  const [cx, cy] = iso(gx, gy, z);
  const r = 4.2 * scale;
  const h = 8 * scale;
  return (
    <g>
      <path
        d={`M${cx + r - 0.5} ${cy - h * 0.75} q${4.5 * scale} 0 ${4 * scale} ${3 * scale} q-0.5 ${2.6 * scale} -${4 * scale} ${2.4 * scale}`}
        fill="none"
        stroke={shade(fill, -0.15)}
        strokeWidth={1.6 * scale}
      />
      <Pot gx={gx} gy={gy} z={z} r={r} h={h} fill={fill} inner="#5a3d26" />
      {steam &&
        [0, 1].map((i) => (
          <motion.path
            key={i}
            d={`M${cx - 1.5 + i * 3} ${cy - h - 3} q-2.5 -4 0 -7 q2.5 -3 0 -7`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 0.75, 0], y: [0, -5, -9] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 1.2, ease: 'easeOut' }}
          />
        ))}
    </g>
  );
}

const LEAVES = [
  [-6, -23, 4, 9, -32],
  [6, -25, 4, 10, 28],
  [0, -30, 3.6, 10, 2],
  [-11, -18, 3, 7, -62],
  [11, -19, 3, 7, 60],
  [-3, -35, 3, 8, -14],
  [4.5, -36, 2.6, 7, 20],
];
const BLADES = [
  [-4, 32, -4],
  [0, 44, 1],
  [4, 30, 5],
  [-1, 24, -8],
  [6, 20, 8],
  [-7, 18, -9],
];
const VINES = [
  [-7, 0, 26],
  [-2, 2, 34],
  [5, 1, 20],
];

/** Potted plant. variant: 'leafy' | 'tall' (snake plant) | 'hanging' (trailing vines). */
export function Plant({ gx, gy, z = 0, scale = 1, pot = '#BC6C25', leaf = '#7C8F5A', variant = 'leafy' }) {
  const [cx, cy] = iso(gx, gy, z);
  const dark = shade(leaf, -0.22);
  const light = shade(leaf, 0.18);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`} pointerEvents="none">
      <ellipse cx="5" cy="1.5" rx="12" ry="4.5" fill="#000" opacity="0.09" />
      <path d="M-8 -14 L8 -14 L6 0 Q0 3 -6 0 Z" fill={pot} />
      <path d="M2 -14 L8 -14 L6 0 Q4 1.6 2 2 Z" fill="#000" opacity="0.1" />
      <ellipse cx="0" cy="-14" rx="8.4" ry="3" fill={shade(pot, 0.16)} />
      <ellipse cx="0" cy="-14" rx="6.6" ry="2.2" fill="#5b4330" />
      {variant === 'leafy' &&
        LEAVES.map(([x, y, rx, ry, rot], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${x} ${y})`}
            fill={i % 3 === 0 ? dark : i % 3 === 1 ? leaf : light}
          />
        ))}
      {variant === 'tall' &&
        BLADES.map(([x, h, tilt], i) => (
          <path
            key={i}
            d={`M${x - 2.2} -14 Q${x - 3.4} ${-14 - h * 0.6} ${x + tilt} ${-14 - h} Q${x + 3.4} ${-14 - h * 0.5} ${x + 2.2} -14 Z`}
            fill={i % 2 ? leaf : dark}
          />
        ))}
      {variant === 'hanging' && (
        <>
          {VINES.map(([x, sway, len], i) => (
            <g key={i}>
              <path d={`M${x} -13 q${sway + 3} ${len * 0.5} ${sway} ${len}`} fill="none" stroke={dark} strokeWidth="0.9" />
              {[0.25, 0.5, 0.75, 1].map((t) => (
                <ellipse
                  key={t}
                  cx={x + sway * t + (t * 10) % 3 - 1}
                  cy={-13 + len * t}
                  rx="2.4"
                  ry="1.6"
                  transform={`rotate(${t * 120 - 40} ${x + sway * t} ${-13 + len * t})`}
                  fill={t > 0.6 ? leaf : light}
                />
              ))}
            </g>
          ))}
          <ellipse cx="-3" cy="-17" rx="4" ry="2.6" fill={leaf} />
          <ellipse cx="3" cy="-18" rx="4" ry="2.6" fill={light} />
        </>
      )}
    </g>
  );
}

/** Helper: line endpoints from two screen points. */
export function lineXY([x1, y1], [x2, y2]) {
  return { x1, y1, x2, y2 };
}

/** Small padlock icon drawn in local px (use inside an OnWall group). */
export function Padlock({ x = 0, y = 0, color = '#1b1712', scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-3.2 0 V-3.4 a3.2 3.2 0 0 1 6.4 0 V0" fill="none" stroke={color} strokeWidth="1.3" />
      <rect x="-4.6" y="-0.4" width="9.2" height="7.4" rx="1" fill={color} />
      <circle cx="0" cy="3" r="1.1" fill="#fff" opacity="0.8" />
    </g>
  );
}

/** Small mono sign plate in local px. */
export function SignPlate({ x = 0, y = 0, text, fill = '#1b1712', color = '#fff', width }) {
  const w = width ?? text.length * 3.9 + 8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={w} height="9" fill={fill} />
      <text x={w / 2} y="6.2" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="5.4" fill={color} letterSpacing="0.4">
        {text}
      </text>
    </g>
  );
}
