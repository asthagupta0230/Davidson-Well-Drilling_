import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const LOOP_X = [-1.6, 0, 1.6];
const DEPTH = 3.1;

function buildLoopCurve(x) {
  const r = 0.13;
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(x - r, 0, 0),
    new THREE.Vector3(x - r, -DEPTH + 0.35, 0),
    new THREE.Vector3(x - r, -DEPTH + 0.12, 0),
    new THREE.Vector3(x, -DEPTH, 0),
    new THREE.Vector3(x + r, -DEPTH + 0.12, 0),
    new THREE.Vector3(x + r, -DEPTH + 0.35, 0),
    new THREE.Vector3(x + r, 0, 0),
  ]);
}

function LoopFallback() {
  return (
    <svg
      viewBox="0 0 420 300"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="36" y="66" width="348" height="10" rx="3" fill="#008FCB" />
      <line x1="20" y1="60" x2="400" y2="60" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />
      {[120, 210, 300].map((x) => (
        <g key={x}>
          <path
            d={`M ${x - 9} 66 V 236 C ${x - 9} 252, ${x + 9} 252, ${x + 9} 236 V 66`}
            fill="none"
            stroke="#03AFF7"
            strokeWidth="3"
          />
          <circle cx={x} cy="252" r="4" fill="#8CE0FF" />
        </g>
      ))}
      <text x="20" y="290" fill="#8CE0FF" fontSize="9" fontWeight="700">
        CLOSED-LOOP GROUND HEAT EXCHANGER
      </text>
    </svg>
  );
}

/**
 * Interactive three.js geothermal ground loop: three borehole U-loops under a
 * gridded surface, with heat-exchange particles travelling the loop. Pointer
 * tilts the model; `mode` swaps the circulating flow colour.
 */
export default function LoopScene({ mode = "extract" }) {
  const containerRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(false);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const world = new THREE.Group();
    world.position.y = 0.75;
    scene.add(world);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x102a40, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 5, 6);
    const rim = new THREE.DirectionalLight(0x03aff7, 1.1);
    rim.position.set(-4, 1, -5);
    scene.add(key, rim);

    const disposables = [];

    const groundGeometry = new THREE.CircleGeometry(4.5, 64);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x142b3d,
      roughness: 0.94,
      metalness: 0.06,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0.002;
    world.add(ground);
    disposables.push(groundGeometry, groundMaterial);

    const grid = new THREE.GridHelper(9, 20, 0x03aff7, 0x008fcb);
    grid.position.y = 0.004;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    grid.material.depthWrite = false;
    world.add(grid);
    disposables.push(grid.geometry, grid.material);

    const manifoldGeometry = new THREE.BoxGeometry(3.85, 0.14, 0.22);
    const manifoldMaterial = new THREE.MeshStandardMaterial({
      color: 0x008fcb,
      metalness: 0.45,
      roughness: 0.35,
      emissive: 0x008fcb,
      emissiveIntensity: 0.25,
    });
    const manifold = new THREE.Mesh(manifoldGeometry, manifoldMaterial);
    manifold.position.y = 0.14;
    world.add(manifold);
    disposables.push(manifoldGeometry, manifoldMaterial);

    const loopMaterial = new THREE.MeshStandardMaterial({
      color: 0x03aff7,
      emissive: 0x03aff7,
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.32,
    });
    disposables.push(loopMaterial);

    const curves = LOOP_X.map((x) => buildLoopCurve(x));
    curves.forEach((curve) => {
      const geometry = new THREE.TubeGeometry(curve, 120, 0.035, 8, false);
      const tube = new THREE.Mesh(geometry, loopMaterial);
      world.add(tube);
      disposables.push(geometry);
    });

    // Heat-exchange particles travelling the loops.
    const particleGeometry = new THREE.SphereGeometry(0.055, 10, 10);
    const upMaterial = new THREE.MeshBasicMaterial({ color: 0x03aff7 });
    const downMaterial = new THREE.MeshBasicMaterial({ color: 0x8ce0ff });
    disposables.push(particleGeometry, upMaterial, downMaterial);

    const particles = [];
    curves.forEach((curve, curveIndex) => {
      for (let i = 0; i < 3; i += 1) {
        const forward = (i + curveIndex) % 2 === 0;
        const material = forward ? upMaterial : downMaterial;
        const mesh = new THREE.Mesh(particleGeometry, material);
        world.add(mesh);
        particles.push({
          mesh,
          curve,
          direction: forward ? 1 : -1,
          offset: (i + 0.25) / 3,
          speed: 0.075,
        });
      }
    });

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 2.3, 7.4);
    camera.lookAt(0, -0.55, 0);

    const pointer = { x: 0, target: 0 };
    const startedAt = performance.now();
    let elapsed = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const draw = () => {
      world.rotation.y = Math.sin(elapsed * 0.22) * 0.22 + pointer.x * 0.5;
      world.rotation.x = Math.sin(elapsed * 0.16) * 0.03;
      const extracting = modeRef.current === "extract";
      loopMaterial.emissiveIntensity = extracting ? 1.05 : 0.55;
      for (const particle of particles) {
        const t =
          (particle.offset + elapsed * particle.speed * particle.direction) % 1;
        const wrapped = t < 0 ? t + 1 : t;
        particle.curve.getPointAt(wrapped, particle.mesh.position);
        particle.mesh.material = extracting
          ? particle.direction > 0
            ? upMaterial
            : downMaterial
          : particle.direction > 0
            ? downMaterial
            : upMaterial;
      }
      renderer.render(scene, camera);
    };

    const shouldRun = () => !disposed && !reducedMotion && visible && !document.hidden;

    const tick = (now) => {
      frame = 0;
      elapsed = (now - startedAt) / 1000;
      pointer.x += (pointer.target - pointer.x) * 0.06;
      draw();
      if (shouldRun()) frame = window.requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (!frame && shouldRun()) frame = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.target = ((event.clientX - rect.left) / rect.width - 0.5) * 1.6;
    };
    const onPointerLeave = () => {
      pointer.target = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      ensureRunning();
    });
    intersection.observe(container);

    document.addEventListener("visibilitychange", ensureRunning);
    if (canTilt) {
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);
    }

    resize();
    draw();
    setHasWebGL(true);
    ensureRunning();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", ensureRunning);
      if (canTilt) {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      }
      for (const item of disposables) item.dispose();
      world.clear();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <div
        ref={containerRef}
        className={`absolute inset-0 ${hasWebGL ? "" : "invisible"}`}
      />
      {!hasWebGL && <LoopFallback />}
    </div>
  );
}
