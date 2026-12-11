import Footage from "./Footage";
import { why } from "@/lib/content";

export default function Why() {
  return (
    <section id="why" data-tone="light" data-ground="ghee" className="px-5 pt-20 pb-24 lg:px-[5vw] lg:pt-36 lg:pb-40">
      <div className="relative z-20 mx-auto grid max-w-[76rem] items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
        <Footage />
        <div>
          <h2 className="voice text-[clamp(2.25rem,5vw,3.75rem)]">Why Vayastha</h2>
          <dl className="mt-9 lg:mt-12">
            {why.map((w) => (
              <div key={w.title} className="border-t border-ink/15 py-6 last:border-b xl:grid xl:grid-cols-[15rem_1fr] xl:gap-10">
                <dt className="text-xl leading-snug font-semibold">{w.title}</dt>
                <dd className="mt-1.5 max-w-[46ch] text-ink-soft xl:mt-0.5">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
