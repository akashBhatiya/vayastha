"use client";

import { useEffect, useRef } from "react";

const TICKS = Array.from({ length: 100 }, (_, i) => i);

// The real washing, filmed, shown round like the plate inside a ring of one hundred ticks,
// the same count the plate's rim carries. Its caption rides the ring.
export default function Footage() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => (video.controls = true));
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <figure>
      <div className="relative mx-auto aspect-square w-[min(84vw,30rem)]">
        <svg viewBox="-16 -16 232 232" className="absolute inset-0 h-full w-full text-bronze-deep" aria-hidden>
          <defs>
            <path id="ring-arc" d="M -11 100 A 111 111 0 0 0 211 100" />
          </defs>
          <text className="ring-arc">
            <textPath href="#ring-arc" startOffset="50%" textAnchor="middle">
              Washed by hand
            </textPath>
          </text>
          {TICKS.map((i) => {
            const a = (i / 100) * Math.PI * 2;
            const inner = i % 10 === 0 ? 89.5 : 92.5;
            return (
              <line
                key={i}
                x1={(100 + Math.sin(a) * inner).toFixed(2)}
                y1={(100 - Math.cos(a) * inner).toFixed(2)}
                x2={(100 + Math.sin(a) * 97).toFixed(2)}
                y2={(100 - Math.cos(a) * 97).toFixed(2)}
                stroke="currentColor"
                strokeWidth={i % 10 === 0 ? 1 : 0.6}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div className="absolute inset-[14.3%] overflow-hidden rounded-full bg-patina-900">
          <video
            ref={ref}
            className="h-full w-full object-cover"
            src="/churn.mp4"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Ghee being washed by hand"
          />
        </div>
      </div>
      <figcaption className="sr-only">Washed by hand</figcaption>
    </figure>
  );
}
