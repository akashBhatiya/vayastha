"use client";

import { useId, useState, type FormEvent } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { product, site, whatsapp } from "@/lib/content";

// No backend: the order is sent as a prefilled WhatsApp message to the brand number.
export default function Order() {
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const errorId = useId();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const phone = String(f.get("phone")).replace(/\D/g, "");
    const address = String(f.get("address")).trim();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setSent(false);
      setError("That mobile number is not 10 digits starting with 6 to 9. Check it and try again.");
      return;
    }
    setError("");
    setSent(true);
    window.open(
      whatsapp(
        `Hi Vayastha, I'd like to order:\n${qty} × ${site.product} (${product.qty}) = ₹${qty * product.price}\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}`,
      ),
      "_blank",
    );
  };

  return (
    <div id="order" className="mt-24 max-w-[38rem] scroll-mt-24 lg:mt-40">
      <h2 className="voice text-[clamp(2.25rem,5vw,3.75rem)]">Order a jar</h2>
      <p className="mt-4 max-w-[38ch] text-ink-soft">
        This form opens WhatsApp with your order written out. You send it from there.
      </p>

      <form onSubmit={submit} className="mt-9 lg:mt-12">
        <div className="flex items-center justify-between gap-6 border-y border-ink/15 py-5">
          <div className="flex items-center gap-4">
            <button type="button" aria-label="One jar fewer" disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="disc">
              <Minus size={18} aria-hidden />
            </button>
            <p className="min-w-[5.5rem] text-center text-xl font-medium tabular-nums" aria-live="polite">
              {qty} {qty === 1 ? "jar" : "jars"}
            </p>
            <button type="button" aria-label="One jar more" disabled={qty >= 10} onClick={() => setQty(qty + 1)} className="disc">
              <Plus size={18} aria-hidden />
            </button>
          </div>
          <p className="text-right">
            <span className="count block text-[2rem]">₹{qty * product.price}</span>
            <s className="text-ink-soft">₹{qty * product.mrp}</s>
          </p>
        </div>

        <div className="mt-8 grid gap-7">
          <label className="block">
            <span className="fact text-ink-soft">Your name</span>
            <input className="field" name="name" required autoComplete="name" />
          </label>
          <label className="block">
            <span className="fact text-ink-soft">Mobile number</span>
            <input
              className="field"
              name="phone"
              required
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10 digits"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              onInput={() => error && setError("")}
            />
            {error && (
              <span id={errorId} role="alert" className="mt-2.5 block font-medium text-fault">
                {error}
              </span>
            )}
          </label>
          <label className="block">
            <span className="fact text-ink-soft">Delivery address</span>
            <textarea className="field resize-none" name="address" required rows={3} autoComplete="street-address" />
          </label>
        </div>

        <button className="tag tag-patina mt-9 w-full">
          <MessageCircle size={18} aria-hidden />
          Order on WhatsApp · ₹{qty * product.price}
        </button>
        <p role="status" className="mt-4 min-h-[1.55em] text-ink-soft">
          {sent && "WhatsApp has opened with your order. Send the message there to place it."}
        </p>
      </form>
    </div>
  );
}
