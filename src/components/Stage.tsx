"use client";

import { useEffect, useRef } from "react";

// The fixed WebGL canvas behind the page. three.js loads after first paint; if WebGL is
// missing, `data-webgl="off"` lets the page fall back to the product photograph.
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const root = document.documentElement;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    (async () => {
      const style = getComputedStyle(root);
      const family = style.getPropertyValue("--font-anek").trim() || "sans-serif";
      const label = style.getPropertyValue("--font-label").trim() || "serif";
      try {
        const { mountStage } = await import("@/three/stage");
        if (cancelled) return;
        dispose = mountStage(canvas, {
          family,
          label,
          reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => {
            if (!cancelled) root.dataset.webgl = "on";
          },
        });
      } catch {
        root.dataset.webgl = "off";
      }
    })();

    return () => {
      cancelled = true;
      dispose?.();
      delete root.dataset.webgl;
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="stage" />;
}
