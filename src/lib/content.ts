export const site = {
  name: "VAYASTHA",
  product: "Shatdhaut Ghrit",
  headline: ["Ghee, washed", "a hundred times."],
  lede: "Shatdhaut Ghrit is Gir cow ghee, washed by hand in water until it turns white, cool and soft.",
  phone: "9099447624",
  email: "vayastha.ayurveda@gmail.com",
  address: "Motavarachha, Surat",
  url: "https://vayastha.in",
};

export const product = {
  qty: "10 gm",
  mrp: 300,
  price: 200,
  ingredients: ["Ghee of Gir cow", "Pure hygiene water", "0.5% smell agent"],
  method: "100 times wash of cow's ghee with water (handmade)",
  shelfLife: "6 months from mfg date",
  storage: "Store in a cool place",
};

export const whatsapp = (text: string) =>
  `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;

export const quickOrder = whatsapp(
  `Hi Vayastha, I'd like to order:\n1 × ${site.product} (${product.qty}) = ₹${product.price}`,
);

export const navLinks = [
  { href: "#washing", label: "The washing" },
  { href: "#details", label: "In the jar" },
  { href: "#faq", label: "Questions" },
];

/** What happens in the plate as the count climbs. */
export const washSteps = [
  [0, "Pure Gir cow ghee meets water."],
  [25, "Hand-washed again and again."],
  [60, "The ghee turns light, cool and soft."],
  [100, "A hundred washes. Shatdhaut Ghrit."],
] as const;

/** The Sanskrit name taken apart: Devanagari, transliteration, meaning. */
export const nameParts = [
  ["शत", "Shat", "a hundred"],
  ["धौत", "Dhaut", "washed"],
  ["घृत", "Ghrit", "ghee"],
] as const;

export const why = [
  { title: "Traditional Ayurvedic preparation", text: "A time-honoured method, followed the way it was meant to be." },
  { title: "Rich, nourishing texture", text: "Soft, whipped and creamy. It melts into skin on touch." },
  { title: "Suitable for daily skincare", text: "Gentle enough to become a part of your everyday routine." },
  { title: "Carefully prepared and packaged", text: "Made in small handmade batches and sealed with care." },
];

export const faqs = [
  { q: "What is Shatdhaut Ghrit?", a: "Ghee of Gir cow, washed 100 times with pure water by hand until it turns into a soft, cool, cream-like texture." },
  { q: "What is inside the jar?", a: "Ghee of Gir cow, pure hygiene water and 0.5% smell agent. Nothing more." },
  { q: "What is the net quantity?", a: "10 gm per jar." },
  { q: "How long does it last and how do I store it?", a: "Shelf life is 6 months from the manufacturing date. Store it in a cool place." },
  { q: "How do I order?", a: "Use the order form on this page. It opens WhatsApp with your order ready to send. You can also call or message us on 9099447624." },
];
