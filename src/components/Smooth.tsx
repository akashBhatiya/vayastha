"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

// Lenis smooths wheel scrolling so the scroll-driven plate turns evenly; it also carries
// in-page anchor jumps. Skipped entirely under reduced motion.
export default function Smooth({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Automated captures scroll by script; smoothing would leave them mid-glide.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    let frame = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
