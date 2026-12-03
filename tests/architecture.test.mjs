import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import Module from "node:module";
import crypto from "node:crypto";
import ts from "typescript";
import config from "../next.config.mjs";
const require = createRequire(import.meta.url);
const previousTsLoader = require.extensions[".ts"];
require.extensions[".ts"] = (mod, path) =>
  mod._compile(
    ts.transpileModule(readFileSync(path, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    path,
  );
const {
  catalogue,
  publications,
  outreachPublications,
  selectedPublications,
  filterPublications,
  isSebastianAuthor,
  resolvePublication,
  publicationHref,
} = require("../src/content/publications.ts");
if (previousTsLoader) require.extensions[".ts"] = previousTsLoader;
else delete require.extensions[".ts"];
const manifest = JSON.parse(
  readFileSync(new URL("../docs/publication-catalogue-manifest.json", import.meta.url), "utf8"),
);
test("individual publication URLs resolve existing scientific records by stable slug or ID", () => {
  for (const publication of publications) {
    assert.equal(resolvePublication(publication.slug), publication);
    assert.equal(resolvePublication(publication.id), publication);
    assert.equal(
      resolvePublication(
        new URL(publicationHref(publication), "https://example.org").searchParams.get(
          "publication",
        ),
      ),
      publication,
    );
  }
  assert.equal(resolvePublication(null), undefined);
  assert.equal(resolvePublication("missing-publication"), undefined);
  assert.equal(resolvePublication(outreachPublications[0].slug), undefined);
  assert.equal(publications.length, 54);
});
test("imports all 59 numbered source records exactly once with correct type counts", () => {
  assert.equal(catalogue.length, 59);
  assert.equal(new Set(catalogue.map((p) => p.id)).size, 59);
  assert.equal(new Set(catalogue.map((p) => p.slug)).size, 59);
  assert.deepEqual(
    catalogue.map((p) => p.sourceNumber),
    Array.from({ length: 59 }, (_, i) => i + 1),
  );
  assert.deepEqual(
    catalogue.reduce((a, p) => ((a[p.publicationType] = (a[p.publicationType] ?? 0) + 1), a), {}),
    { "original-research": 50, review: 2, preprint: 2, outreach: 5 },
  );
  assert.equal(publications.length, 54);
  assert.equal(outreachPublications.length, 5);
});
test("preserves actual DOCX hyperlink targets and editorial English summaries", () => {
  for (const p of catalogue) {
    const original = manifest.records.find((m) => m.sourceNumber === p.sourceNumber);
    assert.equal(p.title, original.title);
    assert.equal(p.sourceUrl, original.sourceLinks[0].url);
    assert.equal(
      crypto.createHash("sha256").update(p.summary.en).digest("hex"),
      original.publicSummarySha256,
    );
    assert.ok(p.summary.es);
    assert.ok(p.authors && p.journal && p.year);
    assert.ok(["https:", "http:"].includes(new URL(p.sourceUrl).protocol));
  }
});
test("validates optional DOIs without inventing missing identifiers", () => {
  const dois = catalogue.filter((p) => p.doi).map((p) => p.doi.toLowerCase());
  assert.equal(new Set(dois).size, dois.length);
  assert.ok(dois.every((doi) => /^10\.\d{4,9}\/\S+$/.test(doi)));
  assert.ok(catalogue.some((p) => !p.doi));
  assert.ok(outreachPublications.every((p) => !p.doi));
});
test("homepage keeps exactly four original selections from the shared catalogue", () => {
  assert.deepEqual(
    selectedPublications.map((p) => p.doi),
    [
      "10.1038/s41589-024-01657-7",
      "10.1021/acs.jcim.2c01367",
      "10.1007/s00726-021-02986-w",
      "10.1002/jcc.26501",
    ],
  );
  assert.deepEqual(
    selectedPublications.map((p) => p.id),
    ["8", "13", "20", "26"],
  );
  assert.ok(selectedPublications.every((p) => catalogue.includes(p)));
});
test("keeps source categories including unassigned papers and excludes outreach from research filters", () => {
  assert.ok(publications.some((p) => p.researchAreas.length === 0));
  for (const p of catalogue)
    assert.ok(
      p.researchAreas.every((a) =>
        ["biocatalysis", "computational", "mechanisms", "antimicrobial"].includes(a),
      ),
    );
  assert.ok(filterPublications("", [], "newest").every((p) => p.publicationType !== "outreach"));
});
test("search supports authors, diacritics, titles and keywords", () => {
  assert.deepEqual(
    filterPublications("Marquez", [], "newest").map((p) => p.id),
    filterPublications("Márquez", [], "newest").map((p) => p.id),
  );
  assert.ok(filterPublications("ElectroPredictor", [], "newest").some((p) => p.id === "13"));
  assert.ok(filterPublications("spectroscopy", [], "newest").length);
  assert.equal(filterPublications("no-such-molecule-xyz", [], "newest").length, 0);
});
test("area, year, type and search filters combine without duplicate records", () => {
  const union = filterPublications("", ["biocatalysis", "mechanisms"], "newest");
  assert.equal(union.filter((p) => p.id === "8").length, 1);
  assert.equal(
    filterPublications("", [], "newest", { publicationType: "original-research" }).length,
    50,
  );
  assert.equal(filterPublications("", [], "newest", { publicationType: "review" }).length, 2);
  assert.equal(filterPublications("", [], "newest", { publicationType: "preprint" }).length, 2);
  const filtered = filterPublications("ElectroPredictor", ["computational"], "newest", {
    year: 2023,
    publicationType: "original-research",
  });
  assert.deepEqual(
    filtered.map((p) => p.id),
    ["13"],
  );
  assert.deepEqual(
    filterPublications("ElectroPredictor", ["antimicrobial"], "newest", {
      publicationType: "review",
    }),
    [],
  );
});
test("year sorting preserves the shared catalogue", () => {
  const newest = filterPublications("", [], "newest"),
    oldest = filterPublications("", [], "oldest");
  assert.equal(newest[0].year, 2026);
  assert.equal(oldest[0].year, 2013);
  assert.ok(newest.every((p, i) => !i || newest[i - 1].year >= p.year));
  assert.ok(oldest.every((p, i) => !i || oldest[i - 1].year <= p.year));
  assert.equal(catalogue[0].sourceNumber, 1);
});
test("author emphasis recognizes Sebastian name variants without marking other authors", () => {
  for (const author of [
    "Cuesta, S.A.",
    "Cuesta, S.",
    "Cuesta-Hoyos, S.",
    "Cuesta Hoyos, S.",
    "Sebastián Cuesta Hoyos",
  ])
    assert.equal(isSebastianAuthor(author), true, author);
  for (const author of ["Mora, J.R.", "Meneses, L.", "Cuesta, M.", "Hoyos, M.S.S.C.", "Xu, G."])
    assert.equal(isSebastianAuthor(author), false, author);
});
test("outreach preserves five magazine PDFs, issue numbers and supplied pages", () => {
  assert.deepEqual(
    outreachPublications.map((p) => p.issue),
    ["23", "22", "21", "19", "17"],
  );
  assert.deepEqual(
    outreachPublications.filter((p) => p.page).map((p) => p.page),
    [10, 14, 45],
  );
  assert.ok(
    outreachPublications.every(
      (p) => p.sourceType === "magazine-pdf" && p.sourceUrl.endsWith(".pdf"),
    ),
  );
});
test("legacy redirects remain permanent without loops", async () => {
  const routes = await config.redirects();
  assert.ok(!routes.some((r) => ["/research", "/publications", "/outreach"].includes(r.source)));
  assert.equal(routes.find((r) => r.source === "/contact").destination, "/collaborate");
  assert.equal(
    routes.find((r) => r.source === "/projects/molecular-mechanisms-reactivity").destination,
    "/research#mechanisms",
  );
  assert.ok(routes.every((r) => r.permanent && r.source !== r.destination));
});
