import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/*
 * Stylised cutaway of a water well: a quarter-cut column of rock strata, a
 * cased borehole, a drill string with bit and a small derrick. The aquifer
 * layer carries a slow shader ripple. Colours are limited to brand colours.
 *
 * Renders with WebGL on every viewport (fewer segments on mobile). If WebGL is
 * unavailable, a static SVG of the same composition is shown instead.
 */

const STRATA = [
  { color: "#03AFF7", height: 0.5 }, // topsoil
  { color: "#FFFFFF", height: 0.55 }, // limestone / clay
  { color: "#008FCB", height: 0.5, aquifer: true }, // water-bearing sand
  { color: "#142B3D", height: 0.6 }, // shale
  { color: "#102A40", height: 0.7 }, // bedrock
];
const TOTAL_DEPTH = STRATA.reduce((sum, layer) => sum + layer.height, 0);
const RADIUS = 1.15;
// The cut sector is centred on +Z (toward the camera) so the borehole is visible.
const CUT_START = Math.PI / 4;
const CUT_LENGTH = Math.PI * 1.5;
const DERRICK_HEIGHT = 2.2;
const DRILL_TOP = DERRICK_HEIGHT + 0.05;
const DRILL_BOTTOM = -TOTAL_DEPTH + 0.2;

const WATER_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WATER_FRAGMENT = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uBright;

  void main() {
    float sway = sin(vUv.x * 18.0 + uTime * 0.45) * 0.6;
    float band = sin(vUv.y * 46.0 + sway - uTime * 1.1);
    float crest = smoothstep(0.86, 1.0, band);
    vec3 color = mix(uDeep, uBright, 0.3 + 0.35 * (band * 0.5 + 0.5));
    color = mix(color, vec3(1.0), crest * 0.4);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function createBeam(from, to, thickness, material, disposables) {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  const geometry = new THREE.BoxGeometry(thickness, length, thickness);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize()
  );
  disposables.push(geometry);
  return mesh;
}

function buildRig(segments) {
  const scene = new THREE.Scene();
  const rig = new THREE.Group();
  const disposables = [];
  scene.add(rig);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x102a40, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(4, 6, 5);
  const rim = new THREE.DirectionalLight(0x03aff7, 0.8);
  rim.position.set(-5, 2, -4);
  scene.add(key, rim);

  const waterMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color("#008FCB") },
      uBright: { value: new THREE.Color("#03AFF7") },
    },
    vertexShader: WATER_VERTEX,
    fragmentShader: WATER_FRAGMENT,
    side: THREE.DoubleSide,
  });
  disposables.push(waterMaterial);

  let surfaceY = 0;
  for (const layer of STRATA) {
    const geometry = new THREE.CylinderGeometry(
      RADIUS,
      RADIUS,
      layer.height,
      segments,
      1,
      false,
      CUT_START,
      CUT_LENGTH
    );
    let material = waterMaterial;
    if (!layer.aquifer) {
      material = new THREE.MeshStandardMaterial({
        color: layer.color,
        roughness: 0.75,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      disposables.push(material);
    }
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = surfaceY - layer.height / 2;
    rig.add(mesh);

    const edgeGeometry = new THREE.EdgesGeometry(geometry, 25);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x102a40,
      transparent: true,
      opacity: 0.3,
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    edges.position.copy(mesh.position);
    rig.add(edges);
    disposables.push(geometry, edgeGeometry, edgeMaterial);

    surfaceY -= layer.height;
  }

  // Open borehole, seen through the cut sector.
  const boreGeometry = new THREE.CylinderGeometry(
    0.2,
    0.2,
    TOTAL_DEPTH,
    Math.max(24, segments / 2),
    1,
    true
  );
  const boreMaterial = new THREE.MeshStandardMaterial({
    color: 0x102a40,
    roughness: 0.95,
    side: THREE.BackSide,
  });
  const bore = new THREE.Mesh(boreGeometry, boreMaterial);
  bore.position.y = -TOTAL_DEPTH / 2;
  rig.add(bore);
  disposables.push(boreGeometry, boreMaterial);

  // Steel casing at the top of the bore.
  const casingGeometry = new THREE.CylinderGeometry(
    0.15,
    0.15,
    1.9,
    Math.max(24, segments / 2),
    1,
    true
  );
  const casingMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.3,
    side: THREE.DoubleSide,
  });
  const casing = new THREE.Mesh(casingGeometry, casingMaterial);
  casing.position.y = -0.95;
  rig.add(casing);
  disposables.push(casingGeometry, casingMaterial);

  // Drill string and bit.
  const steelMaterial = new THREE.MeshStandardMaterial({
    color: 0x03aff7,
    metalness: 0.6,
    roughness: 0.3,
  });
  const stringGeometry = new THREE.CylinderGeometry(
    0.035,
    0.035,
    DRILL_TOP - DRILL_BOTTOM,
    12
  );
  const drillString = new THREE.Mesh(stringGeometry, steelMaterial);
  drillString.position.y = (DRILL_TOP + DRILL_BOTTOM) / 2;
  rig.add(drillString);

  const bitGeometry = new THREE.ConeGeometry(0.11, 0.24, 18);
  const bit = new THREE.Mesh(bitGeometry, steelMaterial);
  bit.rotation.x = Math.PI;
  bit.position.y = DRILL_BOTTOM - 0.1;
  rig.add(bit);
  disposables.push(stringGeometry, bitGeometry, steelMaterial);

  // Small derrick above the surface.
  const derrickMaterial = new THREE.MeshStandardMaterial({
    color: 0x102a40,
    metalness: 0.3,
    roughness: 0.55,
  });
  disposables.push(derrickMaterial);
  const derrick = new THREE.Group();
  const legBase = 0.72;
  const legTop = 0.16;
  for (const [sx, sz] of [
    [1, 1],
    [1, -1],
    [-1, -1],
    [-1, 1],
  ]) {
    derrick.add(
      createBeam(
        new THREE.Vector3(sx * legBase, 0, sz * legBase),
        new THREE.Vector3(sx * legTop, DERRICK_HEIGHT, sz * legTop),
        0.045,
        derrickMaterial,
        disposables
      )
    );
  }
  for (const level of [0.7, 1.4]) {
    const f = level / DERRICK_HEIGHT;
    const s = legBase + (legTop - legBase) * f;
    const corners = [
      [s, s],
      [-s, s],
      [-s, -s],
      [s, -s],
    ];
    for (let i = 0; i < corners.length; i += 1) {
      const [ax, az] = corners[i];
      const [bx, bz] = corners[(i + 1) % corners.length];
      derrick.add(
        createBeam(
          new THREE.Vector3(ax, level, az),
          new THREE.Vector3(bx, level, bz),
          0.035,
          derrickMaterial,
          disposables
        )
      );
    }
  }
  const crownGeometry = new THREE.BoxGeometry(0.44, 0.1, 0.44);
  const crown = new THREE.Mesh(crownGeometry, derrickMaterial);
  crown.position.y = DERRICK_HEIGHT + 0.05;
  derrick.add(crown);
  disposables.push(crownGeometry);
  rig.add(derrick);

  return {
    scene,
    rig,
    waterMaterial,
    dispose: () => {
      for (const item of disposables) item.dispose();
    },
  };
}

// Static SVG used before WebGL starts, or if it is unavailable.
const SVG_SURFACE = 200;
const SVG_UNIT = 80;
const SVG_CX = 200;
const SVG_RADIUS = RADIUS * SVG_UNIT;

function StaticCutaway() {
  let cursor = SVG_SURFACE;
  const layers = STRATA.map((layer) => {
    const item = { color: layer.color, top: cursor, h: layer.height * SVG_UNIT };
    cursor += item.h;
    return item;
  });

  return (
    <svg
      viewBox="0 0 400 440"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#102A40" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M118 200 L192 24 M282 200 L208 24 M140 140 H260 M164 90 H236" />
      </g>
      <rect x="188" y="16" width="24" height="10" fill="#102A40" />
      {layers
        .slice()
        .reverse()
        .map((layer) => (
          <g key={layer.top}>
            <ellipse cx={SVG_CX} cy={layer.top + layer.h} rx={SVG_RADIUS} ry="18" fill={layer.color} />
            <rect
              x={SVG_CX - SVG_RADIUS}
              y={layer.top}
              width={SVG_RADIUS * 2}
              height={layer.h}
              fill={layer.color}
            />
            <ellipse cx={SVG_CX} cy={layer.top} rx={SVG_RADIUS} ry="18" fill={layer.color} />
          </g>
        ))}
      <rect x="190" y={SVG_SURFACE} width="20" height="228" fill="#102A40" />
      <rect x="196" y={SVG_SURFACE} width="8" height="110" fill="#FFFFFF" />
      <line x1="200" y1="24" x2="200" y2="412" stroke="#03AFF7" strokeWidth="3" />
      <polygon points="190,412 210,412 200,428" fill="#03AFF7" />
    </svg>
  );
}

export default function DrillingCenterpiece() {
  const containerRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canTilt =
      window.innerWidth >= 1024 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined; // Keep the static SVG fallback.
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75)
    );
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(3.6, 1.3, 8.6);
    camera.lookAt(0, -0.3, 0);

    const { scene, rig, waterMaterial, dispose } = buildRig(
      isMobile ? 36 : 72
    );

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const startedAt = performance.now();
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
    };

    const draw = (now) => {
      const elapsed = (now - startedAt) / 1000;
      waterMaterial.uniforms.uTime.value = elapsed;
      if (canTilt) {
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;
      }
      // Gentle sway that keeps the cut face toward the camera.
      rig.rotation.y = -0.3 + Math.sin(elapsed * 0.22) * 0.2 + pointer.x * 0.25;
      rig.rotation.x = pointer.y * 0.06;
      renderer.render(scene, camera);
    };

    const shouldAnimate = () =>
      !disposed && !reducedMotion && visible && !document.hidden;

    const tick = (now) => {
      frame = 0;
      draw(now);
      if (shouldAnimate()) frame = window.requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (!frame && shouldAnimate()) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now());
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
    draw(performance.now());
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
      dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div
        ref={containerRef}
        className={`absolute inset-0 ${hasWebGL ? "" : "invisible"}`}
      />
      {!hasWebGL && <StaticCutaway />}
    </div>
  );
}
