// Orthographic projection of a torus knot with a moving normal frame.
export function draw(canvas: HTMLCanvasElement, angle = 0) {
  const ctx = canvas.getContext("2d")!;
  canvas.width = 1400;
  canvas.height = 1000;
  ctx.scale(2.5, 2.5);
  const { cos: c, sin: s, PI } = Math,
    tau = 2 * PI;
  type V = number[];
  const norm = (a: V) => a.map((x) => x / Math.hypot(...a));
  const cross = ([x, y, z]: V, [a, b, d]: V) => [
    y * d - z * b,
    z * a - x * d,
    x * b - y * a,
  ];
  function center(t: number) {
    const r = 121 + 46 * c(3 * t),
      a = 2 * t + angle - 0.46;
    return [r * c(a), r * s(a), 70 * s(3 * t)];
  }
  const rings = Array.from({ length: 193 }, (_, i) => {
    const t = (tau * i) / 192,
      o = center(t),
      v = norm(center(t + 0.0001).map((x, j) => x - o[j])),
      u = norm(cross(v, [0, 0, 1])),
      w = cross(v, u);
    return Array.from({ length: 37 }, (_, j) => {
      const a = (tau * j) / 36,
        [x, y, z] = o.map((b, k) => b + 47 * (c(a) * u[k] + s(a) * w[k]));
      return [286 + x * 1.19, 208 + y * 0.79 - z * 0.51, z * 0.79 + y * 0.51];
    });
  });
  const faces = [];
  for (let i = 0; i < 192; i++)
    for (let j = 0; j < 36; j++) {
      const p = [
        rings[i][j],
        rings[i + 1][j],
        rings[i + 1][j + 1],
        rings[i][j + 1],
      ];
      faces.push({ p, z: p.reduce((a, b) => a + b[2], 0) });
    }
  ctx.lineWidth = 0.79;
  ctx.strokeStyle = "#105642";
  ctx.lineJoin = "round";
  for (const { p, z } of faces.sort((a, b) => a.z - b.z)) {
    ctx.beginPath();
    p.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = `hsl(106 24% ${88 + z / 70}%)`;
    ctx.fill();
    ctx.stroke();
  }
}
