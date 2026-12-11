"use client";

import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import { navLinks, product } from "@/lib/content";
import { cn } from "@/lib/utils";

// "bare" tones leave the bar transparent: used where the 3D scene, not copy, sits beneath it.
type Tone = "dark" | "dark-bare" | "light" | "light-bare" | "deep";

// Swatch = the theme's darkest step (its ground); "" is the original verdigris.
const themes = [
  { id: "", name: "Patina", swatch: "#103f3b" },
  { id: "sandal", name: "Sandal", swatch: "#493a35" },
  { id: "slate", name: "Slate", swatch: "#344b5a" },
  { id: "rose", name: "Rose", swatch: "#633e45" },
  { id: "sand", name: "Sand", swatch: "#40392e" },
];

// The bar shows a palette button with a dropdown; the phone menu, which has no room in the
// bar for it, shows the swatches inline instead.
function ThemePicker({ inline = false }: { inline?: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => setCurrent(document.documentElement.dataset.theme ?? ""), []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const away = (e: PointerEvent) => !(e.target as Element).closest("[data-theme-picker]") && setOpen(false);
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", away);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", away);
    };
  }, [open]);

  const pick = (id: string) => {
    const root = document.documentElement;
    if (id) root.dataset.theme = id;
    else delete root.dataset.theme;
    try {
      if (id) localStorage.setItem("theme", id);
      else localStorage.removeItem("theme");
    } catch {}
    setCurrent(id);
    setOpen(false);
  };

  if (inline)
    return (
      <div role="radiogroup" aria-label="Colour theme" className="flex items-center gap-3 border-t border-current/15 py-4">
        <span className="fact mr-auto">Theme</span>
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={current === t.id}
            aria-label={t.name}
            onClick={() => pick(t.id)}
            className={cn(
              "h-9 w-9 rounded-full ring-1 ring-current/30 ring-offset-2 ring-offset-transparent",
              current === t.id && "ring-2 ring-current",
            )}
            style={{ background: t.swatch }}
          />
        ))}
      </div>
    );

  return (
    <div className="relative" data-theme-picker>
      <button
        type="button"
        aria-label="Change colour theme"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
        className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-current transition-colors hover:bg-current/15"
      >
        <Palette size={18} strokeWidth={1.75} aria-hidden />
      </button>
      {open && (
        <ul
          role="menu"
          aria-label="Colour theme"
          className="absolute right-0 top-[calc(100%+.5rem)] min-w-40 rounded-lg bg-ghee p-1.5 text-ink shadow-lg ring-1 ring-ink/10"
        >
          {themes.map((t) => (
            <li key={t.id} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={current === t.id}
                onClick={() => pick(t.id)}
                className={cn(
                  "fact flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-ink/8",
                  current === t.id && "bg-ink/10",
                )}
              >
                <span className="h-4 w-4 shrink-0 rounded-full ring-1 ring-ink/20" style={{ background: t.swatch }} aria-hidden />
                {t.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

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
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:gap-4 sm:px-5 lg:h-[4.5rem] lg:px-[5vw]">
        <a
          href="#top"
          className="voice flex min-w-0 items-center gap-2 text-[1.0625rem] tracking-[.14em] no-underline sm:gap-2.5 sm:tracking-[.2em]"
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
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href="#order"
            onClick={() => setOpen(false)}
            className={cn("tag tag-small", onGhee ? "tag-patina" : "tag-ghee")}
          >
            {/* Phones drop the price so the bar fits; it is on the page right below. */}
            Order<span className="hidden sm:inline"> · ₹{product.price}</span>
          </a>
          <div className="hidden lg:block">
            <ThemePicker />
          </div>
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
        <ThemePicker inline />
      </nav>
    </header>
  );
}
