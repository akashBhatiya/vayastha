import { MessageCircle } from "lucide-react";
import { product, quickOrder, site } from "@/lib/content";

// The plate and the jar are drawn by the 3D stage into the two anchor boxes here; the
// headline rides the plate's far rim on two arcs the stage projects every frame.
export default function Hero() {
  return (
    <section id="top" data-tone="dark" className="hero">
      <div data-stage="plate" data-pose="hero" className="plate-hero" aria-hidden />
      <div data-stage="jar" data-pose="hero" className="jar-hero" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/jar/000.webp" alt="" className="stage-still" />
      </div>

      <h1 className="voice hero-title">{site.headline.join(" ")}</h1>
      <svg data-arch className="arch" aria-hidden>
        <defs>
          <path id="arch-a" />
          <path id="arch-b" />
        </defs>
        <text>
          <textPath href="#arch-a" startOffset="50%" textAnchor="middle">
            {site.headline[0]}
          </textPath>
        </text>
        <text>
          <textPath href="#arch-b" startOffset="50%" textAnchor="middle">
            {site.headline[1]}
          </textPath>
        </text>
      </svg>

      <div className="hero-copy">
        <p className="max-w-[21rem] text-[1.0625rem] leading-snug text-ghee lg:text-lg">{site.lede}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-6">
          <a href={quickOrder} target="_blank" rel="noreferrer" className="tag tag-ghee max-lg:w-full">
            <MessageCircle size={18} aria-hidden />
            Order on WhatsApp · ₹{product.price}
          </a>
          <p className="fact text-verdigris max-lg:order-first max-lg:w-full">
            {product.qty} jar · <s>MRP ₹{product.mrp}</s>
          </p>
        </div>
      </div>
    </section>
  );
}
