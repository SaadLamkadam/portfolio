"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Signal object — a small Three.js wireframe icosahedron in the brand palette.
 *
 * Loaded only on the client and only when the pointer is fine and motion is allowed.
 * Purely decorative (aria-hidden), so it never competes with the copy.
 */
export function SignalObject() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      // WebGL guard: no GPU context (old device, headless, privacy mode) -> fail silently.
      const probe = document.createElement("canvas");
      const hasWebGL = !!(probe.getContext("webgl") || probe.getContext("webgl2"));
      if (!hasWebGL) return;

      const THREE = await import("three");
      if (disposed) return;
      const host = hostRef.current;
      if (!host) return;

      try {
        const w = host.clientWidth || 420;
        const h = host.clientHeight || 420;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
        camera.position.z = 6.2;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h);
        renderer.setClearColor(0x000000, 0);
        host.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Wireframe icosahedron — ink lines, one accent face marker.
        const geo = new THREE.IcosahedronGeometry(1.9, 1);
        const wire = new THREE.LineSegments(
          new THREE.WireframeGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.85 }),
        );
        group.add(wire);

        // Accent inner node — the "signal".
        const node = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.32, 0),
          new THREE.MeshBasicMaterial({ color: 0x0057ff, wireframe: true }),
        );
        group.add(node);

        // Small orbit ring.
        const ring = new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(
            Array.from({ length: 96 }, (_, i) => {
              const a = (i / 96) * Math.PI * 2;
              return new THREE.Vector3(Math.cos(a) * 2.8, Math.sin(a) * 2.8, 0);
            }),
          ),
          new THREE.LineBasicMaterial({ color: 0x0057ff, transparent: true, opacity: 0.6 }),
        );
        ring.rotation.x = Math.PI / 2.4;
        group.add(ring);

        let raf = 0;
        let pointerX = 0;
        let pointerY = 0;

        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          pointerX = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
          pointerY = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
        };
        host.addEventListener("pointermove", onMove, { passive: true });

        const start = performance.now();
        const render = () => {
          const t = (performance.now() - start) / 1000;
          group.rotation.y = t * 0.18 + pointerX;
          group.rotation.x = Math.sin(t * 0.25) * 0.12 + pointerY;
          node.rotation.y = -t * 0.6;
          ring.rotation.z = t * 0.08;
          renderer.render(scene, camera);
          raf = requestAnimationFrame(render);
        };
        render();
        setReady(true);

        const onResize = () => {
          const rw = host.clientWidth || w;
          const rh = host.clientHeight || h;
          camera.aspect = rw / rh;
          camera.updateProjectionMatrix();
          renderer.setSize(rw, rh);
        };
        window.addEventListener("resize", onResize);

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          host.removeEventListener("pointermove", onMove);
          geo.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // GPU/context failure: leave the portrait alone and skip the decoration.
        setReady(false);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="signal-object"
      data-ready={ready ? "true" : "false"}
      aria-hidden="true"
    />
  );
}
