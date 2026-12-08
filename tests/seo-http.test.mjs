import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const base = process.env.SITE_TEST_BASE;
const enabled = { skip: !base };
const paths = ["", "/about", "/research", "/publications", "/collaborate", "/outreach"];
const origin = "https://sebastiancuesta.com";
const html = async (path) => {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  return response.text();
};

test(
  "HTTP: language-specific HTML, reciprocal alternates and canonicals on all six page pairs",
  enabled,
  async () => {
    for (const path of paths) {
      for (const lang of ["en", "es"]) {
        const url = (lang === "es" ? "/es" : "") + path || "/";
        const text = await html(url);
        assert.match(text, new RegExp(`<html[^>]*lang="${lang}"`));
        const canonical = text.match(/rel="canonical" href="([^"]+)"/);
        assert.ok(canonical, url + " canonical");
        assert.equal(new URL(canonical[1]).href, new URL(url, origin).href);
        assert.match(text, /hrefLang="en"/i);
        assert.match(text, /hrefLang="es"/i);
        assert.match(text, /hrefLang="x-default"/i);
        assert.ok(!text.includes('href="http://localhost:3000'), url + " metadata origin");
        if (lang === "es") assert.match(text, /Contactar/);
      }
    }
  },
);

test(
  "HTTP: filtered and individual publication requests render real records in each locale",
  enabled,
  async () => {
    for (const prefix of ["", "/es"]) {
      const filtered = await html(prefix + "/publications?area=biocatalysis");
      assert.equal((filtered.match(/data-publication-mode="expanded"/g) || []).length, 3);
      const selected = await html(prefix + "/publications?publication=8");
      assert.equal((selected.match(/data-selected-publication="true"/g) || []).length, 1);
      assert.equal((selected.match(/data-publication-mode=/g) || []).length, 54);
      assert.ok(filtered.includes(`href="${prefix}/publications?area=computational"`));
    }
  },
);

test(
  "HTTP: permanent legacy redirects preserve locale, queries and specific research anchors",
  enabled,
  async () => {
    for (const prefix of ["", "/es"]) {
      const response = await fetch(
        base + prefix + "/projects/molecular-mechanisms-reactivity?ref=qa",
        { redirect: "manual" },
      );
      assert.equal(response.status, 308);
      const destination = new URL(response.headers.get("location"), base);
      assert.equal(destination.pathname, prefix + "/research");
      assert.equal(destination.searchParams.get("ref"), "qa");
      assert.equal(destination.hash, "#mechanisms");
      const contact = await fetch(base + prefix + "/contact?ref=qa", { redirect: "manual" });
      assert.equal(contact.status, 308);
      assert.equal(
        new URL(contact.headers.get("location"), base).pathname,
        prefix + "/collaborate",
      );
    }
    const internal = await fetch(base + "/en/about?ref=qa", { redirect: "manual" });
    assert.equal(internal.status, 308);
    assert.equal(new URL(internal.headers.get("location"), base).pathname, "/about");
  },
);

test(
  "HTTP: sitemap, robots and hidden Notes have correct indexing boundaries",
  enabled,
  async () => {
    const sitemap = await html("/sitemap.xml");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 12);
    assert.ok(sitemap.includes(origin + "/es/collaborate"));
    assert.ok(!/<loc>[^<]*(?:projects|contact|notes|\/en(?:\/|<))/.test(sitemap));
    assert.match(sitemap, /hreflang="es"/);
    const robots = await html("/robots.txt");
    assert.ok(robots.includes(origin + "/sitemap.xml"));
    for (const prefix of ["", "/es"])
      assert.match(await html(prefix + "/notes"), /name="robots" content="noindex/);
  },
);

test("HTTP: both CV downloads remain exact approved PDFs", enabled, async () => {
  const hashes = {
    en: "85da00e9e839bcbb722b726f52fc0c2f5740de14f2c17fd87b45a590948d8149",
    es: "21c543dc95dd033ef0f96f60a6b0d2a8600bf818c20ca69cae78e520e810f8c6",
  };
  for (const [lang, hash] of Object.entries(hashes)) {
    const response = await fetch(base + `/sebastian-cuesta-cv-${lang}.pdf`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /application\/pdf/);
    assert.equal(
      createHash("sha256")
        .update(Buffer.from(await response.arrayBuffer()))
        .digest("hex"),
      hash,
    );
  }
});
