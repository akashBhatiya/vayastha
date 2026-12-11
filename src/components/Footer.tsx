import { MessageCircle } from "lucide-react";
import { product, quickOrder, site } from "@/lib/content";

const closing = "One jar, a hundred washes.";

// The page closes where it began: the plate returns from below, now full of washed ghee,
// and the last line rides its rim the way the headline did.
export default function Footer() {
  return (
    <footer data-tone="deep" className="foot text-ghee">
      <div className="relative z-20 px-5 pt-16 lg:px-[5vw] lg:pt-24">
        <h2 className="sr-only">{closing}</h2>
        <div className="mx-auto grid max-w-[76rem] gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <address className="not-italic">
            <dl className="grid sm:grid-cols-3 sm:gap-x-10">
              <div className="border-t border-ghee/15 py-4">
                <dt className="fact text-verdigris">Call or WhatsApp</dt>
                <dd className="mt-1.5 text-xl font-medium">
                  <a href={`tel:+91${site.phone}`} className="no-underline hover:underline">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="border-t border-ghee/15 py-4">
                <dt className="fact text-verdigris">Email</dt>
                <dd className="mt-1.5 text-xl font-medium break-words">
                  <a href={`mailto:${site.email}`} className="no-underline hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-ghee/15 py-4">
                <dt className="fact text-verdigris">Address</dt>
                <dd className="mt-1.5 text-xl font-medium">{site.address}</dd>
              </div>
            </dl>
          </address>
          <a href={quickOrder} target="_blank" rel="noreferrer" className="tag tag-ghee lg:mb-4">
            <MessageCircle size={18} aria-hidden />
            Order on WhatsApp · ₹{product.price}
          </a>
        </div>
        <p className="fact mx-auto mt-10 max-w-[76rem] text-verdigris">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
      <div data-stage="plate" data-pose="foot" className="plate-foot" aria-hidden>
        <svg viewBox="0 0 1000 1000" className="foot-arc">
          <defs>
            <path id="foot-arc" d="M -48 500 A 548 548 0 0 1 1048 500" />
          </defs>
          <text>
            <textPath href="#foot-arc" startOffset="50%" textAnchor="middle">
              {closing}
            </textPath>
          </text>
        </svg>
      </div>
    </footer>
  );
}
