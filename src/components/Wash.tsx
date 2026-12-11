"use client";

import { useEffect, useRef, useState } from "react";
import { nameParts, site, washSteps } from "@/lib/content";
import { clamp, observeScrollProgress, smoothstep } from "@/lib/utils";
import { washCount, wipeAmount } from "@/lib/wash";

const TICKS = Array.from({ length: 100 }, (_, i) => i);

// Fixed, hand-spread values (no randomness, so server and client render the same): petals
// leave the top one after another, each on its own lane, size, sway and turn.
const PETALS = [
  { x: 14, delay: 0, dur: 11, size: 2.03, sway: 38, spin: 200 },
  { x: 72, delay: 1.6, dur: 12.5, size: 1.55, sway: -30, spin: -160 },
  { x: 38, delay: 3.1, dur: 10.5, size: 2.43, sway: 44, spin: 240 },
  { x: 88, delay: 4.7, dur: 13, size: 1.76, sway: -40, spin: 180 },
  { x: 25, delay: 6.2, dur: 12, size: 1.42, sway: 28, spin: -220 },
  { x: 60, delay: 7.6, dur: 11.5, size: 2.16, sway: -36, spin: 150 },
  { x: 6, delay: 9.1, dur: 13.5, size: 1.69, sway: 32, spin: -190 },
  { x: 48, delay: 10.4, dur: 12, size: 1.89, sway: -42, spin: 210 },
];

// The section pins while the visitor scrolls through one hundred washes. The 3D stage
// reads the same progress to turn the ghee white and fill the rim's ticks; here it drives
// the count, the line under it, and the white that floods the page at the end.
export default function Wash() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => (ref.current ? observeScrollProgress(ref.current, setP) : undefined), []);

  const washes = Math.floor(washCount(p) + 0.0001);
  const line = [...washSteps].reverse().find(([n]) => washes >= n)![1];
  const wipe = wipeAmount(p);
  const reading = 1 - smoothstep(0.82, 0.88, p);
  // The name's own count: the ring appears as the white settles and fills tick by tick,
  // the three words arrive in reading order, then the closing line.
  // (Ink on white only: the ring waits until the wipe has covered the screen.)
  const ringIn = smoothstep(0.925, 0.95, p);
  const filled = Math.round(100 * clamp((p - 0.93) / 0.06));
  const parts = [0, 1, 2].map((k) => smoothstep(0.94 + k * 0.014, 0.962 + k * 0.014, p));
  const closing = smoothstep(0.978, 0.995, p);
  // Once the name is up, it is copy that will scroll under the bar as the pin releases,
  // so the bar goes solid (ghee on ghee) instead of letting the Devanagari run through the links.
  const tone = ringIn > 0 ? "light" : wipe > 0.4 ? "light-bare" : "dark-bare";

  return (
    <section id="washing" ref={ref} data-wash data-tone={tone} className="wash">
      <div className="wash-pin">
        <div data-stage="plate" data-pose="wash" className="plate-wash" aria-hidden />
        <div className="wipe" style={{ ["--wipe" as string]: wipe }} aria-hidden />

        <h2 className="sr-only">The hundred washes</h2>
        <div className="wash-read text-ghee" style={{ opacity: reading, visibility: reading ? "visible" : "hidden" }}>
          <p className="flex items-end gap-3">
            <span className="count text-[4.75rem] lg:text-[6rem]">{washes}</span>
            <span className="fact pb-1.5 text-verdigris lg:pb-2.5">
              of 100
              <br />
              washes
            </span>
          </p>
          <p aria-live="polite" className="mt-4 min-h-[2.4em] max-w-[17ch] text-[1.5rem] leading-[1.2] font-medium lg:mt-6 lg:text-[1.875rem]">
            {line}
          </p>
        </div>

        {/* Pink lotus petals drift down one at a time behind the name. */}
        <div
          className="petals"
          data-on={ringIn > 0.5 ? "" : undefined}
          style={{ opacity: ringIn, visibility: ringIn ? "visible" : "hidden" }}
          aria-hidden
        >
          {PETALS.map((pt, i) => (
            <span
              key={i}
              className="petal-fall"
              style={{
                left: `${pt.x}%`,
                animationDuration: `${pt.dur}s`,
                animationDelay: `${pt.delay}s`,
              }}
            >
              <span
                className="petal-sway"
                style={{
                  width: `${pt.size}rem`,
                  ["--sway" as string]: `${pt.sway}px`,
                  ["--spin" as string]: `${pt.spin}deg`,
                  animationDuration: `${pt.dur / 2.5}s`,
                }}
              >
                <svg viewBox="0 0 24 36">
                  <path d="M12 0C19.5 9 22 22 12 36 2 22 4.5 9 12 0Z" fill="url(#petal-pink)" />
                  <path d="M12 5V31" stroke="#fff" strokeOpacity=".45" strokeWidth=".8" fill="none" />
                </svg>
              </span>
            </span>
          ))}
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="petal-pink" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e2648f" />
                <stop offset=".55" stopColor="#f29bb8" />
                <stop offset="1" stopColor="#fcd9e4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div
          className="name-seal text-ink"
          style={{ opacity: ringIn, visibility: ringIn ? "visible" : "hidden" }}
        >
          {/* The plate's hundred rim ticks, printed: they fill once more as the name arrives. */}
          <svg viewBox="-16 -16 232 232" className="name-ring" aria-hidden>
            <defs>
              <path id="name-arc" d="M -11 100 A 111 111 0 0 0 211 100" />
            </defs>
            <text className="ring-arc" style={{ opacity: closing }}>
              <textPath href="#name-arc" startOffset="50%" textAnchor="middle">
                One hundred washes, by hand
              </textPath>
            </text>
            {TICKS.map((i) => {
              const a = (i / 100) * Math.PI * 2;
              const major = i % 10 === 0;
              const inner = major ? 89.5 : 92.5;
              return (
                <line
                  key={i}
                  x1={(100 + Math.sin(a) * inner).toFixed(2)}
                  y1={(100 - Math.cos(a) * inner).toFixed(2)}
                  x2={(100 + Math.sin(a) * 97).toFixed(2)}
                  y2={(100 - Math.cos(a) * 97).toFixed(2)}
                  stroke="currentColor"
                  strokeWidth={major ? 1 : 0.6}
                  strokeLinecap="round"
                  opacity={i < filled ? 1 : 0.16}
                />
              );
            })}
          </svg>

          <div className="name-body px-6 text-center">
            <p lang="sa" className="sr-only">
              शतधौत घृत
            </p>
            {/* The name taken apart: each word, then how it is said and what it means. */}
            <dl className="flex justify-center gap-x-[clamp(1rem,4vw,2.75rem)]">
              {nameParts.map(([deva, word, meaning], k) => (
                <div key={word} className="flex flex-col items-center" style={{ opacity: parts[k] }}>
                  <dt>
                    <span lang="sa" aria-hidden className="deva block text-[clamp(2rem,8.6vw,5rem)]">
                      {deva}
                    </span>
                    <span className="name-rule" aria-hidden />
                    <span className="voice mt-3 block text-lg lg:mt-4 lg:text-2xl">{word}</span>
                  </dt>
                  <dd className="mt-1 text-sm text-ink-soft lg:text-lg">{meaning}</dd>
                </div>
              ))}
            </dl>
            <p
              className="mx-auto mt-6 max-w-[19ch] text-[0.9375rem] lg:max-w-[34ch] text-balance text-ink-soft lg:mt-10 lg:text-xl"
              style={{ opacity: closing }}
            >
              The name of {site.product} is its method.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
