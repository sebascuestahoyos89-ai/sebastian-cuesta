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
const {
  configureContactAnalytics,
  trackContactEvent,
  createContactMeasurement,
  contactSources,
} = require("../src/lib/analytics.ts");
if (oldLoader) require.extensions[".ts"] = oldLoader;
else delete require.extensions[".ts"];

test("analytics is off by default and follows consent withdrawal without replaying discarded events", () => {
  assert.equal(trackContactEvent({ name: "contact_form_view", language: "en" }), false);
  let consent = false;
  const events = [];
  const stop = configureContactAnalytics({
    hasConsent: () => consent,
    send: (e) => events.push(e),
  });
  try {
    assert.equal(trackContactEvent({ name: "contact_form_view", language: "en" }), false);
    consent = true;
    assert.equal(events.length, 0);
    assert.equal(trackContactEvent({ name: "contact_form_view", language: "es" }), true);
    consent = false;
    assert.equal(trackContactEvent({ name: "contact_form_submit_success", language: "es" }), false);
    assert.equal(events.length, 1);
  } finally {
    stop();
  }
});

test("event allowlist strips personal fields, rejects arbitrary events and supports all four CTA sources", () => {
  const events = [];
  const stop = configureContactAnalytics({ hasConsent: () => true, send: (e) => events.push(e) });
  try {
    for (const source of contactSources)
      trackContactEvent({
        name: "contact_cta_click",
        language: "en",
        source,
        email: "should-not-be-forwarded@example.org",
        query: "?message=private",
      });
    assert.equal(events.length, 4);
    assert.ok(events.every((e) => Object.keys(e).sort().join() === "language,name,source"));
    assert.equal(trackContactEvent({ name: "unexpected", language: "en" }), false);
    assert.equal(
      trackContactEvent({ name: "contact_cta_click", language: "en", source: "arbitrary" }),
      false,
    );
    assert.equal(trackContactEvent({ name: "contact_form_view", language: "xx" }), false);
  } finally {
    stop();
  }
});

test("a contact page records each view and confirmed success once, despite repeated callbacks", () => {
  const events = [];
  const stop = configureContactAnalytics({ hasConsent: () => true, send: (e) => events.push(e) });
  try {
    const measurement = createContactMeasurement("es");
    assert.equal(measurement.record("contact_form_view"), true);
    assert.equal(measurement.record("contact_form_view"), false);
    assert.equal(measurement.record("contact_form_submit_success"), true);
    assert.equal(measurement.record("contact_form_submit_success"), false);
    assert.equal(events.length, 2);
    const nextPage = createContactMeasurement("es");
    assert.equal(nextPage.record("contact_form_view"), true);
  } finally {
    stop();
  }
});

test("analytics respects privacy signals and provider failures cannot break form success", () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  const stop = configureContactAnalytics({
    hasConsent: () => true,
    send: () => {
      throw Error("provider unavailable");
    },
  });
  try {
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: { doNotTrack: "1" },
    });
    assert.equal(trackContactEvent({ name: "contact_form_view", language: "en" }), false);
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: { globalPrivacyControl: true },
    });
    assert.equal(trackContactEvent({ name: "contact_form_view", language: "en" }), false);
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: {} });
    assert.doesNotThrow(() =>
      trackContactEvent({ name: "contact_form_submit_success", language: "en" }),
    );
  } finally {
    stop();
    if (descriptor) Object.defineProperty(globalThis, "navigator", descriptor);
    else delete globalThis.navigator;
  }
});
