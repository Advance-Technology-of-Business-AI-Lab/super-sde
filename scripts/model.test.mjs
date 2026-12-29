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

test("tesseract has 24 square faces with four vertices and four edges each", async () => {
  const { faces } = await import("../src/concept/model.ts");
  assert.equal(faces.length, 24);
  assert.equal(
    new Set(faces.map((f) => [...f].sort((a, b) => a - b).join(","))).size,
    24,
  );
  for (const face of faces) {
    assert.equal(new Set(face).size, 4);
    for (let i = 0; i < 4; i++)
      assert.ok(
        edges.some(
          ([a, b]) =>
            (a === face[i] && b === face[(i + 1) % 4]) ||
            (b === face[i] && a === face[(i + 1) % 4]),
        ),
      );
  }
});

test("appearance uses explicit URL choice before saved preference, with an academic default", async () => {
  const { resolveTheme } = await import("../src/concept/theme.ts");
  assert.equal(resolveTheme(null, null), "academic");
  assert.equal(resolveTheme("academic", "technology"), "academic");
  assert.equal(resolveTheme("technology", "academic"), "technology");
  assert.equal(resolveTheme(null, "technology"), "technology");
  assert.equal(resolveTheme("invalid", "invalid"), "academic");
});

test("each capability position has its own bilingual definition and name", async () => {
  const { capabilityNames, positionDefinitions, scopeCapabilities } =
    await import("../src/concept/positions.ts");
  assert.equal(capabilityNames.length, 16);
  assert.equal(positionDefinitions.length, 16);
  for (let lang = 0; lang < 2; lang++) {
    assert.equal(new Set(positionDefinitions.map((d) => d[lang])).size, 16);
    assert.ok(capabilityNames.every((n) => n[lang].length > 0));
  }
  assert.equal(scopeCapabilities.length, 4);
  assert.ok(
    scopeCapabilities.every(
      (a) =>
        a.length === 2 && a.every((p) => p.length === 2 && p.every(Boolean)),
    ),
  );
});

test("label columns contain eight non-overlapping labels each at multiple rotations", async () => {
  const { layoutLabels } = await import("../src/concept/labels.ts");
  for (let angle = 0; angle < 6.28; angle += 0.2) {
    const labels = layoutLabels(
      vertices.map((v) => project(v, 0.58, -0.38, angle)),
    );
    for (const left of [true, false]) {
      const ys = labels
        .filter((p) => p.left === left)
        .map((p) => p.y)
        .sort((a, b) => a - b);
      assert.equal(ys.length, 8);
      assert.ok(ys.every((y, j) => j === 0 || y - ys[j - 1] >= 46));
    }
  }
});

test("shared position codes round-trip every vertex and reject invalid inputs", async () => {
  const { positionFromCode } = await import("../src/concept/icons.ts");
  for (let i = 0; i < 16; i++)
    assert.equal(
      positionFromCode(vertices[i].map((v) => (v > 0 ? "1" : "0")).join("")),
      i,
    );
  for (const invalid of [null, "", "111", "2222", "11111", "<svg>"])
    assert.equal(positionFromCode(invalid), 15);
});

test("only the four three-domain combinations and the four-domain combination qualify", async () => {
  const { qualifyingPositions, domainCode, isSuperEngineer, domainCount } =
    await import("../src/concept/domains.ts");
  assert.deepEqual(qualifyingPositions.map(domainCode), [
    "1110",
    "1101",
    "1011",
    "0111",
    "1111",
  ]);
  for (let i = 0; i < 16; i++)
    assert.equal(isSuperEngineer(i), domainCount(i) >= 3);
  assert.equal(isSuperEngineer(-1), false);
  assert.equal(isSuperEngineer(16), false);
  assert.equal(isSuperEngineer(1.5), false);
});

test("every position has complete bilingual content and the next step targets missing domains", async () => {
  const { profile } = await import("../src/concept/positions.ts");
  const { domains, isSuperEngineer } =
    await import("../src/concept/domains.ts");
  assert.deepEqual(
    domains.map((d) => d.key),
    ["B", "C", "I", "M"],
  );
  for (let id = 0; id < 16; id++) {
    const p = profile(id);
    assert.equal(p.qualifies, isSuperEngineer(id));
    assert.equal(p.claimed.length, p.count);
    assert.equal(p.missing.length, 4 - p.count);
    assert.ok(p.definition.every(Boolean));
    assert.ok(p.problem.every(Boolean));
    assert.ok(
      p.next.length > 0 &&
        p.next.every((pair) => pair.length === 2 && pair.every(Boolean)),
    );
    if (p.qualifies) {
      assert.ok(p.deliverables.length >= 3);
      assert.ok(p.evidence.length >= 3);
    }
  }
});
