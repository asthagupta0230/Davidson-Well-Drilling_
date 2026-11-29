/**
 * Pure helpers for homepage Three.js strata layer and published FAQ selection.
 */

export function getSubsurfaceConfig({
  width = 1440,
  prefersReducedMotion = false,
  isSoftwareGl = false,
} = {}) {
  const isMobile = width < 768;

  if (isMobile) {
    return {
      shouldRenderWebGL: false,
      animate: false,
      pixelRatio: 1,
      antialias: false,
      strataRingCount: 0,
      shaderSegments: 0,
    };
  }

  return {
    shouldRenderWebGL: true,
    animate: !prefersReducedMotion,
    pixelRatio: isSoftwareGl ? 1 : 1.5,
    antialias: !isSoftwareGl,
    strataRingCount: 6,
    shaderSegments: isSoftwareGl ? 24 : 48,
  };
}

export function isSoftwareRendererString(rendererString = "") {
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
    String(rendererString)
  );
}

export function detectSoftwareWebGL() {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return isSoftwareRendererString(gpu);
  } catch {
    return true;
  }
}

/**
 * Selects only non-draft, verified FAQs across distinct categories for the homepage preview.
 */
export function getPublishedHomeFaqs(categories = [], maxItems = 4) {
  if (!Array.isArray(categories) || maxItems <= 0) return [];

  const picked = [];
  const seenQuestions = new Set();

  // First pass: pick the first non-draft item from each category for broad topic coverage
  for (const category of categories) {
    if (picked.length >= maxItems) break;
    const items = Array.isArray(category.items) ? category.items : [];
    const firstPublished = items.find((item) => !item.isDraft && item.question);
    if (firstPublished && !seenQuestions.has(firstPublished.question)) {
      seenQuestions.add(firstPublished.question);
      picked.push({
        id: `${category.id}-0`,
        categoryLabel: category.label,
        question: firstPublished.question,
        answer: firstPublished.answer,
      });
    }
  }

  // Second pass: fill remaining slots with any additional published items
  if (picked.length < maxItems) {
    for (const category of categories) {
      const items = Array.isArray(category.items) ? category.items : [];
      for (let i = 0; i < items.length; i += 1) {
        if (picked.length >= maxItems) break;
        const item = items[i];
        if (!item.isDraft && item.question && !seenQuestions.has(item.question)) {
          seenQuestions.add(item.question);
          picked.push({
            id: `${category.id}-${i}`,
            categoryLabel: category.label,
            question: item.question,
            answer: item.answer,
          });
        }
      }
    }
  }

  return picked;
}
