/**
 * Isometric math helpers.
 * Grid coordinates (gx, gy) are floor tiles; z is height in screen pixels.
 * gx runs toward the lower-right of the screen, gy toward the lower-left.
 */
export const HALF_W = 32;
export const HALF_H = 16;
export const GRID = 8;
export const WALL_H = 156;
export const ORIGIN = { x: 300, y: 178 };
export const VIEWBOX = '0 0 600 470';

/** Length of one grid unit along a wall or floor axis, in local SVG px. */
export const UNIT = Math.hypot(HALF_W, HALF_H);
const A = HALF_W / UNIT;
const B = HALF_H / UNIT;

const r2 = (n) => Math.round(n * 100) / 100;

/** Project a grid point to screen coordinates. */
export function iso(gx, gy, z = 0) {
  return [ORIGIN.x + (gx - gy) * HALF_W, ORIGIN.y + (gx + gy) * HALF_H - z];
}

/** Point list for <polygon points>. */
export const pts = (points) => points.map(([x, y]) => `${r2(x)},${r2(y)}`).join(' ');

/** Path data from a list of screen points. */
export const pathD = (points, close = true) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${r2(x)} ${r2(y)}`).join(' ') + (close ? ' Z' : '');

/** Grid units → local px inside OnWall / OnFloor groups. */
export const u = (grid) => grid * UNIT;

/**
 * Affine matrices that map flat 2D drawings onto isometric planes.
 * Local x is measured in px along the plane, local y points DOWN (−z).
 */
// Plane parallel to the right/back wall (gy = const). Local x → +gx.
export function wallRMatrix(gx, z, gy = 0) {
  const [x, y] = iso(gx, gy, z);
  return `matrix(${A} ${B} 0 1 ${r2(x)} ${r2(y)})`;
}
// Plane parallel to the left/back wall (gx = const). Local x → −gy (reads left-to-right).
export function wallLMatrix(gy, z, gx = 0) {
  const [x, y] = iso(gx, gy, z);
  return `matrix(${A} ${-B} 0 1 ${r2(x)} ${r2(y)})`;
}
// Horizontal plane at height z. Local x → +gx, local y → +gy.
export function floorMatrix(gx, gy, z = 0) {
  const [x, y] = iso(gx, gy, z);
  return `matrix(${A} ${B} ${-A} ${B} ${r2(x)} ${r2(y)})`;
}

/** Lighten (amt > 0) or darken (amt < 0) a hex color. */
export function shade(hex, amt) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const num = parseInt(h, 16);
  const target = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const ch = (v) => Math.round((target - v) * p + v);
  const r = ch((num >> 16) & 255);
  const g = ch((num >> 8) & 255);
  const b = ch(num & 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/** "r g b" triplet for Tailwind's rgb(var(--x) / alpha) colors. */
export function rgbTriplet(hex) {
  const h = hex.replace('#', '');
  const num = parseInt(h, 16);
  return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`;
}

/** Deterministic pseudo-random generator, so "organic" details never jitter between renders. */
export function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* --------------------------- path finding ---------------------------- */
export const tileKey = (x, y) => `${x},${y}`;
const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const inside = (x, y, size) => x >= 0 && y >= 0 && x < size && y < size;

/** Breadth-first search on the tile grid. Returns tiles to walk (excluding start) or null. */
export function findPath(start, goal, blocked, size = GRID) {
  const startKey = tileKey(start[0], start[1]);
  const goalKey = tileKey(goal[0], goal[1]);
  if (startKey === goalKey) return [];
  if (blocked.has(goalKey) || !inside(goal[0], goal[1], size)) return null;
  const prev = new Map([[startKey, null]]);
  const queue = [start];
  while (queue.length) {
    const [cx, cy] = queue.shift();
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx;
      const ny = cy + dy;
      const nk = tileKey(nx, ny);
      if (!inside(nx, ny, size) || blocked.has(nk) || prev.has(nk)) continue;
      prev.set(nk, [cx, cy]);
      if (nk === goalKey) {
        const path = [];
        let cur = [nx, ny];
        while (cur && tileKey(cur[0], cur[1]) !== startKey) {
          path.unshift(cur);
          cur = prev.get(tileKey(cur[0], cur[1]));
        }
        return path;
      }
      queue.push([nx, ny]);
    }
  }
  return null;
}

/** Closest walkable tile to a (possibly blocked) target. */
export function nearestFree(target, blocked, size = GRID) {
  const seen = new Set([tileKey(target[0], target[1])]);
  const queue = [target];
  while (queue.length) {
    const [cx, cy] = queue.shift();
    if (inside(cx, cy, size) && !blocked.has(tileKey(cx, cy))) return [cx, cy];
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx;
      const ny = cy + dy;
      const nk = tileKey(nx, ny);
      if (!inside(nx, ny, size) || seen.has(nk)) continue;
      seen.add(nk);
      queue.push([nx, ny]);
    }
  }
  return null;
}
