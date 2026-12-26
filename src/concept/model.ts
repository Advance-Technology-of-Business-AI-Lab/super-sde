export type Point = [number, number, number, number];
export const vertices: Point[] = Array.from(
  { length: 16 },
  (_, id) => [0, 1, 2, 3].map((bit) => (id & (1 << bit) ? 1 : -1)) as Point,
);
export const edges: [number, number][] = vertices.flatMap((_, i) =>
  [0, 1, 2, 3]
    .filter((bit) => !(i & (1 << bit)))
    .map((bit) => [i, i ^ (1 << bit)] as [number, number]),
);
export function rotate(
  point: Point,
  a: number,
  b: number,
  angle: number,
): Point {
  const out = [...point] as Point,
    c = Math.cos(angle),
    s = Math.sin(angle);
  out[a] = point[a] * c - point[b] * s;
  out[b] = point[a] * s + point[b] * c;
  return out;
}
export function project(
  point: Point,
  yaw: number,
  pitch: number,
  fourth: number,
) {
  let p = rotate(point, 0, 3, fourth);
  p = rotate(p, 1, 3, 0.27);
  p = rotate(p, 0, 2, yaw);
  p = rotate(p, 1, 2, pitch);
  const perspective4 = 3.8 / (3.8 - p[3]);
  const xyz = p.slice(0, 3).map((x) => x * perspective4);
  const perspective3 = 6 / (6 - xyz[2]);
  return {
    x: 450 + xyz[0] * perspective3 * 122,
    y: 325 + xyz[1] * perspective3 * 122,
    z: xyz[2],
  };
}
// Six choices of varying coordinates, four assignments of the remaining coordinates.
export const faces: number[][] = [];
for (let a = 0; a < 4; a++)
  for (let b = a + 1; b < 4; b++)
    for (let v = 0; v < 16; v++) {
      if (v & (1 << a) || v & (1 << b)) continue;
      faces.push([v, v ^ (1 << a), v ^ (1 << a) ^ (1 << b), v ^ (1 << b)]);
    }
