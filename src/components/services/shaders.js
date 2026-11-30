/**
 * GLSL sources for the services page.
 * Brand palette only:
 *   ink     #102A40  (0.063, 0.165, 0.251)
 *   dark    #142B3D  (0.078, 0.169, 0.239)
 *   deep    #008FCB  (0.000, 0.561, 0.796)
 *   bright  #03AFF7  (0.012, 0.686, 0.969)
 *   pale    #8CE0FF  (0.549, 0.878, 1.000)
 */

export const WATER_FRAGMENT = `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (uPointer - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.055;
  float md = length(p - m);

  float flow = fbm(p * 2.2 + vec2(0.0, t * 1.15));
  float strata = sin((p.y + flow * 0.5 - t * 0.55) * 9.0);
  float lines = smoothstep(0.66, 1.0, abs(strata));

  float ripple = sin(p.y * 20.0 - t * 3.4 + md * 7.0 - uPointer.y * 3.0);
  float caustic = smoothstep(0.45, 1.0, ripple * 0.5 + 0.5);
  caustic *= smoothstep(0.95, 0.15, md);

  // A slow pointer wake.
  float wake = smoothstep(0.34, 0.0, md) * uIntensity;

  vec3 ink = vec3(0.063, 0.165, 0.251);
  vec3 dark = vec3(0.078, 0.169, 0.239);
  vec3 deep = vec3(0.000, 0.561, 0.796);
  vec3 bright = vec3(0.012, 0.686, 0.969);
  vec3 pale = vec3(0.549, 0.878, 1.000);

  vec3 col = mix(ink, dark, uv.y);
  col = mix(col, deep, flow * 0.3);
  col = mix(col, bright, lines * 0.09 + caustic * 0.26 + wake * 0.18);
  col = mix(col, pale, caustic * lines * 0.42);

  float vignette = smoothstep(1.35, 0.25, length(p * vec2(0.92, 1.08)));
  col *= 0.58 + 0.42 * vignette;

  gl_FragColor = vec4(col, 1.0);
}
`;

export const FRACTURE_FRAGMENT = `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.01;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (vUv - vec2(0.5, 0.42)) * vec2(aspect, 1.0);
  float pressure = clamp(uIntensity, 0.0, 1.0);
  float t = uTime * 0.06;

  float ang = atan(p.y, p.x);
  float rad = length(p);
  float seed = fbm(vec2(rad * 3.0 - t, ang * 2.0 + t));

  float spokes = abs(sin(ang * 9.0 + seed * 5.0 + t * 1.6));
  float primary = smoothstep(1.0 - 0.035 - pressure * 0.075, 1.0, 1.0 - spokes);
  primary *= smoothstep(0.95, 0.12, rad);

  float fine = abs(sin(ang * 23.0 - seed * 7.0 - t * 2.2));
  float secondary = smoothstep(1.0 - 0.02 - pressure * 0.05, 1.0, 1.0 - fine);
  secondary *= smoothstep(0.88, 0.08, rad) * 0.62;

  float vein = max(primary, secondary);
  float glow = exp(-rad * 3.6) * (0.18 + pressure * 0.95);
  float grain = fbm(p * 5.0 + uTime * 0.02);

  vec3 ink = vec3(0.063, 0.165, 0.251);
  vec3 deep = vec3(0.000, 0.561, 0.796);
  vec3 bright = vec3(0.012, 0.686, 0.969);
  vec3 pale = vec3(0.549, 0.878, 1.000);

  vec3 col = ink * (0.72 + grain * 0.4);
  col = mix(col, deep, glow * 0.55);
  col = mix(col, bright, vein * (0.45 + pressure * 0.75));
  col = mix(col, pale, pow(vein, 3.0) * (0.25 + pressure * 0.55));

  // Pointer lights the nearest fracture.
  vec2 m = (uPointer - vec2(0.5, 0.42)) * vec2(aspect, 1.0);
  float pd = length(p - m);
  col += bright * smoothstep(0.22, 0.0, pd) * 0.18;

  float vignette = smoothstep(1.5, 0.2, length((uv - 0.45) * vec2(0.9, 1.05)));
  col *= 0.6 + 0.4 * vignette;

  gl_FragColor = vec4(col, 1.0);
}
`;
