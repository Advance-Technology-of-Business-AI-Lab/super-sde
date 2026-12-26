// Two columns of labels, ordered vertically and separated from the projected graph.
export function layoutLabels(points: { x: number; y: number }[]) {
  const columns = points
    .map((p, i) => ({ ...p, i }))
    .sort((a, b) => a.x - b.x)
    .slice(0, 8);
  const left = new Set(columns.map((p) => p.i));
  const result = points.map(() => ({ x: 0, y: 0, left: false }));
  for (const side of [true, false]) {
    const ordered = points
      .map((p, i) => ({ ...p, i }))
      .filter((p) => left.has(p.i) === side)
      .sort((a, b) => a.y - b.y || a.i - b.i);
    ordered.forEach((p, j) => {
      result[p.i] = { x: side ? 75 : 825, y: 68 + j * 72, left: side };
    });
  }
  return result;
}
