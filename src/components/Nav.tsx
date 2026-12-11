"use client";

import { useEffect, useState } from "react";
import { navLinks, product } from "@/lib/content";
import { cn } from "@/lib/utils";

// "bare" tones leave the bar transparent: used where the 3D scene, not copy, sits beneath it.
type Tone = "dark" | "dark-bare" | "light" | "light-bare" | "deep";

// The bar takes its colours from whichever section sits under it: bare over the 3D scene,
// a solid strip once copy starts scrolling beneath.
export default function Nav() {
  const [tone, setTone] = useState<Tone>("dark");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      for (const el of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) {
          setTone(el.dataset.tone as Tone);
          return;
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // The washing section changes its own tone when the white floods in.
    const tones = new MutationObserver(schedule);
    document.querySelectorAll("[data-tone]").forEach((el) => tones.observe(el, { attributes: true, attributeFilter: ["data-tone"] }));
    return () => {
      tones.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const onGhee = tone.startsWith("light");
  const solid = !tone.endsWith("bare") || open;

  return (
    <header
      className={cn(
        // Only the ink fades; the bar itself must be solid the instant copy slides under it.
        "fixed inset-x-0 top-0 z-40 transition-[color] duration-300",
        onGhee ? "text-ink" : "text-ghee",
        solid && (onGhee ? "bg-ghee" : tone === "deep" || open ? "bg-patina-900" : "bg-patina-800"),
        solid && tone !== "dark" && "shadow-[0_1px_0_0_color-mix(in_srgb,currentColor_14%,transparent)]",
      )}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-5 lg:h-[4.5rem] lg:px-[5vw]">
        <a
          href="#top"
          className="voice flex items-center gap-2.5 text-[1.0625rem] tracking-[.2em] no-underline"
          onClick={() => setOpen(false)}
        >
          {/* The lotus from the logo, drawn as a mask so it takes the bar's ink like the name. */}
          <span className="brand-lotus" aria-hidden />
          VAYASTHA
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="fact no-underline decoration-bronze-lit underline-offset-[.5em] hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <a
            href="#order"
            onClick={() => setOpen(false)}
            className={cn("tag tag-small", onGhee ? "tag-patina" : "tag-ghee")}
          >
            Order · ₹{product.price}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-current transition-colors hover:bg-current/15 lg:hidden"
          >
            <span className="relative block h-2.5 w-[1.125rem]">
              <span className={cn("absolute inset-x-0 top-0 h-[1.5px] bg-current transition-transform duration-300", open && "translate-y-[4px] rotate-45")} />
              <span className={cn("absolute inset-x-0 bottom-0 h-[1.5px] bg-current transition-transform duration-300", open && "-translate-y-[4.5px] -rotate-45")} />
            </span>
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Sections" hidden={!open} className="px-5 pb-5 lg:hidden">
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="voice block border-t border-current/15 py-4 text-2xl no-underline"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
