import { test } from "node:test";
import assert from "node:assert/strict";
import { vertices, edges, rotate, project } from "../src/concept/model.ts";
import { axes, positions } from "../src/concept/content.ts";
test("tesseract has sixteen unique vertices, thirty-two edges and degree four", () => {
  assert.equal(new Set(vertices.map((x) => x.join(","))).size, 16);
  assert.equal(edges.length, 32);
  assert.equal(new Set(edges.map((e) => e.join(","))).size, 32);
  for (let i = 0; i < 16; i++)
    assert.equal(edges.filter(([a, b]) => a === i || b === i).length, 4);
  for (const [a, b] of edges)
    assert.equal(vertices[a].filter((x, i) => x !== vertices[b][i]).length, 1);
});
test("rotation preserves four-dimensional norm", () => {
  for (const v of vertices)
    for (const angle of [0, 0.3, Math.PI, 5.7]) {
      const r = rotate(v, 0, 3, angle);
      assert.ok(Math.abs(r.reduce((a, b) => a + b * b, 0) - 4) < 1e-10);
    }
});
test("projection stays finite through a full 4D turn", () => {
  for (let a = 0; a < Math.PI * 2; a += 0.1)
    for (const v of vertices) {
      const p = project(v, 0.58, -0.38, a);
      assert.ok(
        Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z),
      );
    }
});
test("every vertex has a bilingual name and every axis has two scopes", () => {
  assert.equal(positions.length, vertices.length);
  assert.equal(axes.length, 4);
  assert.ok(positions.every((p) => p.length === 2 && p.every(Boolean)));
  assert.ok(
    axes.every(
      (a) => a.low.length === 2 && a.high.length === 2 && a.detail.length === 2,
    ),
  );
});
