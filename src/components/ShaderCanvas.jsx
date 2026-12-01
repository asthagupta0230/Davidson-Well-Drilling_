import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = [
  "varying vec2 vUv;",
  "void main() {",
  "  vUv = uv;",
  "  gl_Position = vec4(position, 1.0);",
  "}",
].join("\n");

const fragmentShader = [
  "precision highp float;",
  "uniform float uTime;",
  "uniform vec2 uResolution;",
  "uniform vec2 uPointer;",
  "varying vec2 vUv;",
  "float hash(vec2 p) {",
  "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);",
  "}",
  "float noise(vec2 p) {",
  "  vec2 i = floor(p);",
  "  vec2 f = fract(p);",
  "  f = f * f * (3.0 - 2.0 * f);",
  "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),",
  "             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y);",
  "}",
  "void main() {",
  "  float aspect = uResolution.x / max(uResolution.y, 1.0);",
  "  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);",
  "  float time = uTime * 0.045;",
  "  float terrain = noise(p * vec2(3.5, 6.0) + vec2(time, -time * 0.7));",
  "  float strata = sin((p.y * 8.0) + sin(p.x * 3.0 + time) * 1.2 + terrain * 2.0);",
  "  float depth = smoothstep(-0.58, 0.48, p.y + (terrain - 0.5) * 0.16);",
  "  vec3 charcoal = vec3(0.2, 0.2, 0.2);",
  "  vec3 cerulean = vec3(0.0, 0.5843, 0.8510);",
  "  vec3 sky = vec3(0.0, 0.6588, 0.9255);",
  "  vec3 white = vec3(1.0, 1.0, 1.0);",
  "  vec3 color = mix(charcoal, cerulean, step(0.48, terrain + 0.16 * sin(strata)));",
  "  color = mix(color, sky, step(0.78, fract(strata * 0.18)) * step(0.34, depth));",
  "  float contour = 1.0 - smoothstep(0.015, 0.055, abs(fract(strata * 0.18) - 0.5));",
  "  float ring = sin(length((vUv - uPointer) * vec2(aspect, 1.0)) * 28.0 - time * 18.0);",
  "  color = mix(color, sky, step(0.78, contour));",
  "  color = mix(color, white, step(0.985, ring));",
  "  gl_FragColor = vec4(color, 1.0);",
  "}",
].join("\n");

export default function ShaderCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      host.classList.add("shader-canvas-fallback");
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor("#333333", 1);
    host.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.68, 0.52) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const plane = new THREE.Mesh(geometry, material);
    plane.frustumCulled = false;
    scene.add(plane);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      renderer.render(scene, camera);
    };

    const pointerMove = (event) => {
      const rect = host.getBoundingClientRect();
      uniforms.uPointer.value.set(
        (event.clientX - rect.left) / Math.max(rect.width, 1),
        1 - (event.clientY - rect.top) / Math.max(rect.height, 1),
      );
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animationFrame = 0;
    const render = (now) => {
      uniforms.uTime.value = now * 0.001;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(render);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", pointerMove, { passive: true });
    resize();
    if (!prefersReducedMotion) {
      animationFrame = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      host.removeEventListener("pointermove", pointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="shader-canvas" aria-hidden="true" />;
}
