import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import config from "../next.config.mjs";

const require = createRequire(import.meta.url);
const oldLoader = require.extensions[".ts"];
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
const { localizedHref, withoutLanguage, languageFromPath } = require("../src/lib/routing.ts");
const { pageMetadata, indexablePaths } = require("../src/lib/seo.ts");
if (oldLoader) require.extensions[".ts"] = oldLoader;
else delete require.extensions[".ts"];

test("locale navigation preserves filters, repeated parameters and deep links without duplicating prefixes", () => {
  const query =
    "/publications?area=biocatalysis&area=mechanisms&publication=stable-slug#publication-8";
  assert.equal(localizedHref(query, "es"), "/es" + query);
  assert.equal(localizedHref("/es" + query, "es"), "/es" + query);
  assert.equal(localizedHref("/es" + query, "en"), query);
  assert.equal(localizedHref("/collaborate#enquiry", "es"), "/es/collaborate#enquiry");
  assert.equal(localizedHref("/", "es"), "/es");
  assert.equal(withoutLanguage("/es/research"), "/research");
  assert.equal(languageFromPath("/es?ref=old"), "es");
  for (const href of [
    "https://example.org",
    "//example.org",
    "mailto:test@example.org",
    "#enquiry",
    "/api/contact",
    "/sebastian-cuesta-cv-es.pdf",
  ]) {
    assert.equal(localizedHref(href, "es"), href);
  }
});

test("every indexable page has reciprocal canonical and language metadata without query strings", () => {
  for (const path of indexablePaths) {
    const en = pageMetadata(path, "en"),
      es = pageMetadata(path, "es");
    assert.equal(en.alternates.canonical, path);
    assert.equal(es.alternates.canonical, localizedHref(path, "es"));
    assert.deepEqual(en.alternates.languages, es.alternates.languages);
    assert.equal(en.alternates.languages["x-default"], path);
    assert.notEqual(en.title, es.title);
    assert.notEqual(en.description, es.description);
    assert.equal(es.openGraph.locale, "es_ES");
    assert.equal(es.openGraph.url, es.alternates.canonical);
  }
  assert.equal(pageMetadata("/notes", "es").robots.index, false);
  assert.ok(indexablePaths.every((p) => !/projects|contact|notes/.test(p)));
});

test("legacy redirects keep specific research destinations in both languages", async () => {
  const rules = await config.redirects();
  for (const prefix of ["", "/es"]) {
    assert.equal(
      rules.find((r) => r.source === prefix + "/contact").destination,
      prefix + "/collaborate",
    );
    assert.equal(
      rules.find((r) => r.source === prefix + "/projects/molecular-mechanisms-reactivity")
        .destination,
      prefix + "/research#mechanisms",
    );
    assert.ok(
      rules.filter((r) => r.source.startsWith(prefix + "/projects")).every((r) => r.permanent),
    );
  }
});
