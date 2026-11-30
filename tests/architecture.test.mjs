import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import Module from "node:module";
import ts from "typescript";
import config from "../next.config.mjs";
const require = createRequire(import.meta.url);
const path = new URL("../src/content/publications.ts", import.meta.url).pathname.replace(
  /^\/(\w:)/,
  "$1",
);
const mod = new Module(path);
mod.filename = path;
mod.paths = require.resolve.paths("typescript");
mod._compile(
  ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      resolveJsonModule: true,
    },
  }).outputText,
  path,
);
const { publications, selectedPublications, filterPublications } = mod.exports;
test("catalogue contains 35 unique DOI records with bilingual summaries and valid categories", () => {
  assert.equal(publications.length, 35);
  assert.equal(new Set(publications.map((p) => p.doi.toLowerCase())).size, 35);
  for (const p of publications) {
    assert.ok(p.authors && p.title && p.journal && p.year);
    assert.match(p.doi, /^10\.\d{4,9}\//);
    assert.ok(p.summary.en && p.summary.es);
    assert.ok(p.areas.length);
    assert.ok(
      p.areas.every((a) =>
        ["biocatalysis", "computational", "mechanisms", "antimicrobial"].includes(a),
      ),
    );
    assert.equal(new URL(p.abstractUrl).protocol, "https:");
  }
});
test("homepage selection preserves exact requested order and 50–80 word summaries", () => {
  assert.deepEqual(
    selectedPublications.map((p) => p.doi),
    [
      "10.1038/s41589-024-01657-7",
      "10.1021/acs.jcim.2c01367",
      "10.1007/s00726-021-02986-w",
      "10.1002/jcc.26501",
    ],
  );
  assert.deepEqual(selectedPublications[2].areas, ["antimicrobial"]);
  for (const p of selectedPublications)
    for (const language of ["en", "es"]) {
      const n = p.summary[language].trim().split(/\s+/).length;
      assert.ok(n >= 50 && n <= 80, `${p.id} ${language}: ${n} words`);
    }
});
test("search matches authors, keywords and diacritics without duplicates", () => {
  assert.ok(filterPublications("Márquez", [], "newest").length);
  assert.deepEqual(
    filterPublications("Marquez", [], "newest").map((p) => p.id),
    filterPublications("Márquez", [], "newest").map((p) => p.id),
  );
  assert.ok(filterPublications("ElectroPredictor", [], "newest").some((p) => p.id === 13));
  assert.equal(filterPublications("no-such-molecule-xyz", [], "newest").length, 0);
});
test("multi-area filters use union and combine with search", () => {
  const result = filterPublications("", ["biocatalysis", "mechanisms"], "newest");
  assert.ok(result.some((p) => p.id === 8));
  assert.equal(result.filter((p) => p.id === 8).length, 1);
  assert.ok(
    result.every((p) => p.areas.includes("biocatalysis") || p.areas.includes("mechanisms")),
  );
  assert.deepEqual(filterPublications("ElectroPredictor", ["antimicrobial"], "newest"), []);
});
test("year sorting preserves catalogue data", () => {
  const newest = filterPublications("", [], "newest"),
    oldest = filterPublications("", [], "oldest");
  assert.equal(newest[0].year, 2026);
  assert.equal(oldest[0].year, 2017);
  assert.ok(newest.every((p, i) => i === 0 || newest[i - 1].year >= p.year));
  assert.ok(oldest.every((p, i) => i === 0 || oldest[i - 1].year <= p.year));
  assert.equal(publications[0].id, 1);
});
test("old indexed routes map to relevant research anchors without loops", async () => {
  const routes = await config.redirects();
  assert.ok(!routes.some((r) => ["/research", "/publications"].includes(r.source)));
  assert.equal(routes.find((r) => r.source === "/contact").destination, "/collaborate");
  assert.equal(
    routes.find((r) => r.source === "/projects/molecular-mechanisms-reactivity").destination,
    "/research#mechanisms",
  );
  assert.equal(
    routes.find((r) => r.source === "/projects/membrane-proteins-nutrient-acquisition").destination,
    "/research#current-research",
  );
  assert.ok(routes.every((r) => r.permanent && r.source !== r.destination));
});
