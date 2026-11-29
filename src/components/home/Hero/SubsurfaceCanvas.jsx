import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  detectSoftwareWebGL,
  getSubsurfaceConfig,
} from "../../../utils/homeSubsurface.js";

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float radial = length(uv - vec2(0.75, 0.36));
    float ripple = sin(radial * 20.0 - uTime * 0.85) * 0.025 * exp(-radial * 2.5);
    pos.z += ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDeepBlue;
  uniform vec3 uBrightBlue;
  uniform vec3 uNavy;

  void main() {
    vec2 center = vec2(0.76, 0.34);
    float dist = distance(vUv, center);

    // Subtle concentric groundwater ripples
    float wave = sin(dist * 32.0 - uTime * 0.9);
    float ringLine = smoothstep(0.945, 0.996, wave) * exp(-dist * 3.0);

    // Restrained subsurface geological strata contours
    float strataField = sin(vUv.y * 26.0 + sin(vUv.x * 6.0 + uTime * 0.08) * 0.7);
    float contour = smoothstep(0.968, 0.998, strataField) * 0.35;

    // Fade softly across the lower-right field so hero copy & photo remain focal
    float horizMask = smoothstep(0.15, 0.55, vUv.x);
    float vertMask = smoothstep(0.95, 0.25, vUv.y);
    float radialMask = smoothstep(0.92, 0.12, dist);
    float alpha = clamp((ringLine * 0.42 + contour * 0.34) * horizMask * vertMask * radialMask, 0.0, 0.34);

    vec3 color = mix(uDeepBlue, uBrightBlue, clamp(ringLine * 0.75 + 0.2, 0.0, 1.0));
    color = mix(uNavy, color, 0.82);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function SubsurfaceCanvas() {
  const containerRef = useRef(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [motionState, setMotionState] = useState("animated");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const initialConfig = getSubsurfaceConfig({
      width: window.innerWidth,
      prefersReducedMotion,
      isSoftwareGl,
    });

    setMotionState(initialConfig.animate ? "animated" : "reduced");

    if (!initialConfig.shouldRenderWebGL) {
      setFallbackActive(true);
      return undefined;
    }

    let renderer;
    let scene;
    let camera;
    let frameId = 0;
    let disposed = false;
    let activeAnimate = initialConfig.animate;
    let isMobileViewport = false;

    const disposables = [];

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: initialConfig.antialias,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setClearColor(0x102a40, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(initialConfig.pixelRatio);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 720;
      renderer.setSize(width, height);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, -1.8, 4.6);
      camera.lookAt(0.4, -0.1, 0);

      // 1. Custom GLSL water ripple & strata contour plane
      const planeGeo = new THREE.PlaneGeometry(
        9.4,
        5.8,
        initialConfig.shaderSegments,
        initialConfig.shaderSegments
      );
      const shaderMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uDeepBlue: { value: new THREE.Color("#008FCB") },
          uBrightBlue: { value: new THREE.Color("#03AFF7") },
          uNavy: { value: new THREE.Color("#102A40") },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
      });
      const strataPlane = new THREE.Mesh(planeGeo, shaderMat);
      strataPlane.rotation.x = -0.38;
      strataPlane.position.set(0.35, -0.35, -0.45);
      scene.add(strataPlane);
      disposables.push(planeGeo, shaderMat);

      // 2. Restrained 3D Borehole Depth Rings (THREE.Group) tucked into lower-right subsurface zone
      const boreholeGroup = new THREE.Group();
      boreholeGroup.position.set(2.05, -0.55, 0.1);

      const shaftGeo = new THREE.CylinderGeometry(0.008, 0.008, 2.0, 10);
      const shaftMat = new THREE.MeshBasicMaterial({
        color: 0x03aff7,
        transparent: true,
        opacity: 0.2,
      });
      const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
      shaftMesh.rotation.x = Math.PI * 0.12;
      boreholeGroup.add(shaftMesh);
      disposables.push(shaftGeo, shaftMat);

      const ringMatPrimary = new THREE.MeshBasicMaterial({
        color: 0x03aff7,
        transparent: true,
        opacity: 0.2,
      });
      const ringMatDeep = new THREE.MeshBasicMaterial({
        color: 0x008fcb,
        transparent: true,
        opacity: 0.16,
      });
      disposables.push(ringMatPrimary, ringMatDeep);

      const strataRings = [];
      for (let i = 0; i < initialConfig.strataRingCount; i += 1) {
        const radius = 0.24 + i * 0.15;
        const ringGeo = new THREE.TorusGeometry(radius, 0.0035, 8, 48);
        const ringMesh = new THREE.Mesh(
          ringGeo,
          i % 2 === 0 ? ringMatPrimary : ringMatDeep
        );
        ringMesh.rotation.x = Math.PI / 2 - 0.24;
        ringMesh.position.y = 0.35 - i * 0.24;
        boreholeGroup.add(ringMesh);
        strataRings.push(ringMesh);
        disposables.push(ringGeo);
      }

      scene.add(boreholeGroup);
      setFallbackActive(false);

      const startTime = performance.now();

      function afterDraw(cb) {
        if (disposed) return;
        const gl = renderer.getContext();
        if (!gl || typeof gl.fenceSync !== "function") {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      const renderFrame = () => {
        if (disposed || isMobileViewport) return;
        const elapsed = (performance.now() - startTime) * 0.001;
        shaderMat.uniforms.uTime.value = elapsed;

        for (let i = 0; i < strataRings.length; i += 1) {
          const ring = strataRings[i];
          const phase = elapsed * 0.38 + i * 0.55;
          ring.position.y = 0.35 - i * 0.24 + Math.sin(phase) * 0.02;
          ring.rotation.z = elapsed * 0.03 * (i % 2 === 0 ? 1 : -1);
        }

        renderer.render(scene, camera);

        if (!activeAnimate) return;
        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          frameId = window.requestAnimationFrame(renderFrame);
        }
      };

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const nextConfig = getSubsurfaceConfig({
          width: window.innerWidth,
          prefersReducedMotion,
          isSoftwareGl,
        });

        if (!nextConfig.shouldRenderWebGL) {
          isMobileViewport = true;
          activeAnimate = false;
          window.cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
          setFallbackActive(true);
          setMotionState("reduced");
          return;
        }

        const wasMobile = isMobileViewport;
        isMobileViewport = false;
        activeAnimate = nextConfig.animate;
        setFallbackActive(false);
        setMotionState(activeAnimate ? "animated" : "reduced");

        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);

        if (wasMobile || !activeAnimate) {
          renderFrame();
        }
      };

      window.addEventListener("resize", handleResize);
      renderFrame();

      return () => {
        disposed = true;
        window.removeEventListener("resize", handleResize);
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        for (const item of disposables) {
          item.dispose?.();
        }
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFallbackActive(true);
      return undefined;
    }
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      data-testid="hero-subsurface-layer"
      data-webgl-status={fallbackActive ? "fallback" : "active"}
      data-motion={motionState}
    >
      {/* Isolated empty mount container for WebGLRenderer */}
      <div
        ref={containerRef}
        data-testid="hero-subsurface-canvas"
        className={`h-full w-full ${fallbackActive ? "hidden" : "block"}`}
      />

      {/* Clean CSS/SVG geological contour fallback for mobile or unavailable WebGL */}
      {fallbackActive && (
        <svg
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-25"
        >
          <path
            d="M0 490 C 260 440, 560 545, 860 470 C 1020 425, 1120 450, 1200 435"
            stroke="#03AFF7"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
          <path
            d="M0 550 C 280 500, 580 595, 880 520 C 1040 480, 1130 505, 1200 490"
            stroke="#008FCB"
            strokeWidth="1.1"
            strokeOpacity="0.35"
          />
          <circle
            cx="940"
            cy="390"
            r="130"
            stroke="#03AFF7"
            strokeWidth="1"
            strokeOpacity="0.22"
            strokeDasharray="6 6"
          />
        </svg>
      )}
    </div>
  );
}
