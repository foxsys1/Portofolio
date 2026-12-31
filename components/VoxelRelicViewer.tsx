"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

interface VoxelRelicViewerProps {
  glbSrc: string;
  posterSrc: string;
  alt: string;
  accent?: "cyan" | "crimson" | "violet" | "gold";
  heightClass?: string;
}

const ACCENT_HEX: Record<NonNullable<VoxelRelicViewerProps["accent"]>, number> = {
  cyan: 0x34d5ff,
  crimson: 0xd92642,
  violet: 0xc86df2,
  gold: 0xe6b83a,
};

const ACCENT_CSS: Record<NonNullable<VoxelRelicViewerProps["accent"]>, string> = {
  cyan: "#34D5FF",
  crimson: "#D92642",
  violet: "#C86DF2",
  gold: "#E6B83A",
};

type ViewerStatus = "loading" | "ready" | "fallback";

export default function VoxelRelicViewer({
  glbSrc,
  posterSrc,
  alt,
  accent = "cyan",
  heightClass = "h-[300px] sm:h-[360px]",
}: VoxelRelicViewerProps) {
  const { sfx } = useTheme();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const spinRef = useRef(true);
  const pulseRef = useRef(0);
  const resetFnRef = useRef<(() => void) | null>(null);

  const [spinning, setSpinning] = useState(true);
  const [status, setStatus] = useState<ViewerStatus>("loading");

  useEffect(() => {
    spinRef.current = spinning;
  }, [spinning]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let rendererInstance: import("three").WebGLRenderer | null = null;
    let composerInstance: import("three/examples/jsm/postprocessing/EffectComposer.js").EffectComposer | null =
      null;
    let controlsInstance: import("three/examples/jsm/controls/OrbitControls.js").OrbitControls | null =
      null;
    let sceneInstance: import("three").Scene | null = null;
    let canvasEl: HTMLCanvasElement | null = null;
    let removeVisibilityListener: (() => void) | null = null;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      try {
        const [
          THREE,
          { GLTFLoader },
          { OrbitControls },
          { EffectComposer },
          { RenderPixelatedPass },
          { OutputPass },
        ] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/controls/OrbitControls.js"),
          import("three/examples/jsm/postprocessing/EffectComposer.js"),
          import("three/examples/jsm/postprocessing/RenderPixelatedPass.js"),
          import("three/examples/jsm/postprocessing/OutputPass.js"),
        ]);

        if (cancelled) return;

        const width = Math.max(240, container.clientWidth);
        const height = Math.max(220, container.clientHeight);
        const aspect = width / height;
        const frustumSize = 3.2;

        let renderer: import("three").WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          });
        } catch {
          if (!cancelled) setStatus("fallback");
          return;
        }

        rendererInstance = renderer;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.setClearColor(0x000000, 0);

        canvasEl = renderer.domElement;
        canvasEl.style.width = "100%";
        canvasEl.style.height = "100%";
        canvasEl.style.display = "block";
        canvasEl.style.imageRendering = "pixelated";
        container.appendChild(canvasEl);

        const scene = new THREE.Scene();
        sceneInstance = scene;

        const camera = new THREE.OrthographicCamera(
          (-frustumSize * aspect) / 2,
          (frustumSize * aspect) / 2,
          frustumSize / 2,
          -frustumSize / 2,
          0.1,
          40
        );
        camera.position.set(3.8, 3.0, 3.8);
        camera.lookAt(0, 0, 0);

        // Rain World atmospheric lighting rig
        const hemi = new THREE.HemisphereLight(0xd9f2ff, 0x13212d, 1.35);
        scene.add(hemi);

        const goldKey = new THREE.DirectionalLight(0xf6d27a, 1.65);
        goldKey.position.set(4.5, 6.2, 3.5);
        scene.add(goldKey);

        const cyanRim = new THREE.DirectionalLight(0x34d5ff, 1.45);
        cyanRim.position.set(-4.5, 3.2, -3.5);
        scene.add(cyanRim);

        const accentFill = new THREE.PointLight(ACCENT_HEX[accent], 2.2, 12);
        accentFill.position.set(-2.2, 1.8, 3.2);
        scene.add(accentFill);

        const pivot = new THREE.Group();
        scene.add(pivot);

        const controls = new OrbitControls(camera, renderer.domElement);
        controlsInstance = controls;
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minPolarAngle = Math.PI * 0.16;
        controls.maxPolarAngle = Math.PI * 0.48;
        controls.target.set(0, 0, 0);
        controls.update();

        resetFnRef.current = () => {
          camera.position.set(3.8, 3.0, 3.8);
          controls.target.set(0, 0, 0);
          pivot.rotation.y = 0;
          controls.update();
        };

        const composer = new EffectComposer(renderer);
        composerInstance = composer;
        const pixelPass = new RenderPixelatedPass(4, scene, camera, {
          normalEdgeStrength: 0.32,
          depthEdgeStrength: 0.42,
        });
        composer.addPass(pixelPass);
        const outputPass = new OutputPass();
        composer.addPass(outputPass);

        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(glbSrc);
        if (cancelled) return;

        const modelRoot = gltf.scene;
        const box = new THREE.Box3().setFromObject(modelRoot);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 2.15 / maxDim;

        modelRoot.position.sub(center);
        modelRoot.scale.setScalar(scale);
        modelRoot.position.multiplyScalar(scale);
        pivot.add(modelRoot);

        // Render initial frame before fading poster out
        composer.render();
        setStatus("ready");

        let tabVisible = !document.hidden;
        const onVisibility = () => {
          tabVisible = !document.hidden;
        };
        document.addEventListener("visibilitychange", onVisibility);
        removeVisibilityListener = () =>
          document.removeEventListener("visibilitychange", onVisibility);

        let lastTime = performance.now();
        const animate = (now: number) => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(animate);
          if (!tabVisible) {
            lastTime = now;
            return;
          }
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          if (spinRef.current && !prefersReduced) {
            pivot.rotation.y += dt * 0.48;
          }

          if (pulseRef.current > 0) {
            pulseRef.current = Math.max(0, pulseRef.current - dt * 2.2);
            accentFill.intensity = 2.2 + pulseRef.current * 4.5;
            cyanRim.intensity = 1.45 + pulseRef.current * 1.4;
          } else {
            accentFill.intensity = 2.2;
            cyanRim.intensity = 1.45;
          }

          controls.update();
          composer.render();
        };

        rafId = window.requestAnimationFrame(animate);

        resizeObserver = new ResizeObserver((entries) => {
          if (cancelled) return;
          const entry = entries[0];
          if (!entry) return;
          const w = Math.max(240, Math.round(entry.contentRect.width));
          const h = Math.max(220, Math.round(entry.contentRect.height));
          const nextAspect = w / h;
          camera.left = (-frustumSize * nextAspect) / 2;
          camera.right = (frustumSize * nextAspect) / 2;
          camera.top = frustumSize / 2;
          camera.bottom = -frustumSize / 2;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          composer.setSize(w, h);
        });
        resizeObserver.observe(container);
      } catch {
        if (!cancelled) {
          setStatus("fallback");
        }
      }
    })();

    return () => {
      cancelled = true;
      resetFnRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (removeVisibilityListener) removeVisibilityListener();
      if (controlsInstance) controlsInstance.dispose();

      if (sceneInstance) {
        sceneInstance.traverse((obj) => {
          const mesh = obj as import("three").Mesh;
          if (mesh.geometry) {
            mesh.geometry.dispose();
          }
          if (mesh.material) {
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of materials) {
              const record = mat as unknown as Record<string, unknown>;
              for (const val of Object.values(record)) {
                if (
                  val &&
                  typeof val === "object" &&
                  "isTexture" in val &&
                  "dispose" in val &&
                  typeof val.dispose === "function"
                ) {
                  (val.dispose as () => void).call(val);
                }
              }
              mat.dispose();
            }
          }
        });
      }

      if (composerInstance) composerInstance.dispose();
      if (rendererInstance) rendererInstance.dispose();
      if (canvasEl && canvasEl.parentElement) {
        canvasEl.parentElement.removeChild(canvasEl);
      }
    };
  }, [glbSrc, accent]);

  const handleStageClick = () => {
    if (status === "ready") {
      pulseRef.current = 1;
      sfx("confirm");
    }
  };

  return (
    <div
      className={`rpg-frame-inset relative w-full overflow-hidden ${heightClass}`}
      style={{
        background: `radial-gradient(circle at 50% 42%, ${ACCENT_CSS[accent]}26 0%, #0d1924 58%, #070d16 100%)`,
      }}
    >
      {/* Froxel Path-Traced Poster Fallback (always crisp on first paint / no-WebGL) */}
      <img
        src={posterSrc}
        width={512}
        height={512}
        alt={alt}
        className={`pixelated pointer-events-none absolute inset-0 h-full w-full object-contain p-3 transition-opacity duration-300 ${
          status === "ready" ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Interactive Three.js WebGL Host */}
      <div
        ref={hostRef}
        onClick={handleStageClick}
        aria-label={`Interactive 3D voxel model: ${alt}`}
        className={`absolute inset-0 transition-opacity duration-300 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top Status Chip */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
        <span className="rpg-chip flex items-center gap-1.5 bg-[#09101A] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#EEF4F6] uppercase">
          <span
            className="inline-block h-2 w-2"
            style={{ backgroundColor: ACCENT_CSS[accent] }}
          />
          {status === "ready"
            ? "3D VOXEL // PIXEL PASS"
            : status === "fallback"
              ? "PATH-TRACED POSTER"
              : "BOOTING VOXEL..."}
        </span>
      </div>

      {/* Bottom Controls Bar */}
      <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="pointer-events-none rpg-chip bg-[#09101A] px-2 py-1 text-[9px] font-bold tracking-wider text-[#9AB0B8] uppercase">
          {status === "ready" ? "DRAG TO ORBIT · CLICK TO PULSE" : "FROXEL RENDER"}
        </span>

        {status === "ready" && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSpinning((prev) => !prev);
                sfx("toggle");
              }}
              aria-label={spinning ? "Pause turntable rotation" : "Resume turntable rotation"}
              className={`rpg-btn px-2 py-1 text-[10px] leading-none ${
                spinning ? "rpg-btn-gold" : "rpg-btn-slate"
              }`}
            >
              <PixelIcon name={spinning ? "pause" : "play"} size={11} />
              <span>{spinning ? "PAUSE" : "SPIN"}</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetFnRef.current?.();
                sfx("click");
              }}
              aria-label="Reset 3D camera"
              className="rpg-btn rpg-btn-slate px-2 py-1 text-[10px] leading-none"
            >
              RESET
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
