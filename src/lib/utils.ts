import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(Math.max(value, min), max);

export const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/**
 * Reports how far the viewport has travelled through a tall element, from 0 when its
 * top reaches the top of the viewport to 1 when its bottom reaches the bottom.
 */
export function observeScrollProgress(element: HTMLElement, onProgress: (progress: number) => void) {
  let frame = 0;
  const measure = () => {
    frame = 0;
    const rect = element.getBoundingClientRect();
    const travel = Math.max(rect.height - window.innerHeight, 1);
    onProgress(clamp(-rect.top / travel));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  measure();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
