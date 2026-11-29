import test from "node:test";
import assert from "node:assert/strict";
import {
  getSubsurfaceConfig,
  isSoftwareRendererString,
  getPublishedHomeFaqs,
} from "./homeSubsurface.js";
import { faqCategories } from "../data/faqs.js";

test("getSubsurfaceConfig disables WebGL on mobile viewports", () => {
  const mobile = getSubsurfaceConfig({
    width: 390,
    prefersReducedMotion: false,
    isSoftwareGl: false,
  });
  assert.equal(mobile.shouldRenderWebGL, false);
  assert.equal(mobile.animate, false);
});

test("getSubsurfaceConfig honors reduced motion and software WebGL budgets", () => {
  const reduced = getSubsurfaceConfig({
    width: 1440,
    prefersReducedMotion: true,
    isSoftwareGl: false,
  });
  assert.equal(reduced.shouldRenderWebGL, true);
  assert.equal(reduced.animate, false);

  const software = getSubsurfaceConfig({
    width: 1440,
    prefersReducedMotion: false,
    isSoftwareGl: true,
  });
  assert.equal(software.shouldRenderWebGL, true);
  assert.equal(software.pixelRatio, 1);
  assert.equal(software.antialias, false);
  assert.equal(software.shaderSegments, 24);
});

test("isSoftwareRendererString detects SwiftShader and llvmpipe", () => {
  assert.equal(
    isSoftwareRendererString("Google SwiftShader (ANGLE)"),
    true
  );
  assert.equal(isSoftwareRendererString("llvmpipe (LLVM 15.0.6)"), true);
  assert.equal(isSoftwareRendererString("Apple M2 Pro GPU"), false);
});

test("getPublishedHomeFaqs filters out draft items and respects limit", () => {
  const selected = getPublishedHomeFaqs(faqCategories, 4);
  assert.equal(selected.length, 4);
  for (const faq of selected) {
    assert.equal(faq.answer.includes("[Draft for review]"), false);
    assert.ok(faq.question.length > 0);
    assert.ok(faq.categoryLabel.length > 0);
  }
});
