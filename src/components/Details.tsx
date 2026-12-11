import { product } from "@/lib/content";

const rows: [string, React.ReactNode][] = [
  [
    "Ingredients",
    <ul key="i">
      {product.ingredients.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>,
  ],
  ["Method", product.method],
  ["Net quantity", product.qty],
  ["Shelf life", product.shelfLife],
  ["Storage", product.storage],
];

export default function Details() {
  return (
    <div id="details" className="max-w-[38rem] scroll-mt-24">
      <h2 className="voice text-[clamp(2.25rem,5vw,3.75rem)]">What is in the jar</h2>
      <dl className="mt-9 lg:mt-12">
        {rows.map(([term, value]) => (
          <div key={term} className="grid gap-1.5 border-t border-ink/15 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <dt className="fact pt-1.5 text-ink-soft">{term}</dt>
            <dd className="text-xl leading-snug font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-ink/15 pt-8">
        <span className="count text-[4rem]">₹{product.price}</span>
        <s className="text-xl text-ink-soft">MRP ₹{product.mrp}</s>
        <span className="fact text-bronze-deep">{Math.round((1 - product.price / product.mrp) * 100)}% off</span>
      </p>
    </div>
  );
}
