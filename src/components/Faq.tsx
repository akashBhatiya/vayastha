import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" data-tone="light" data-ground="ghee" className="px-5 pt-4 pb-28 lg:px-[5vw] lg:pt-8 lg:pb-44">
      <div className="relative z-20 mx-auto max-w-[76rem] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <h2 className="voice self-start text-[clamp(2.25rem,5vw,3.75rem)] lg:sticky lg:top-28">Questions</h2>
        <div className="mt-9 max-w-[38rem] lg:mt-0">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-ink/15 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="disc shrink-0" aria-hidden>
                  <Plus size={17} className="transition-transform duration-300 group-open:rotate-45" />
                </span>
              </summary>
              <p className="max-w-[54ch] pb-6 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
