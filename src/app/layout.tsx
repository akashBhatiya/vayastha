import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Agentation } from "agentation";
import Smooth from "@/components/Smooth";
import Stage from "@/components/Stage";
import Nav from "@/components/Nav";
import { product, site } from "@/lib/content";

const anek = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
// Used only to redraw the jar's printed label in 3D, where it matches the lettering on the real jar.
const labelFace = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], variable: "--font-label", display: "swap", preload: false });
const anekDeva = Anek_Devanagari({ subsets: ["devanagari"], axes: ["wdth"], variable: "--font-anek-deva", display: "swap", preload: false });

export const metadata: Metadata = {
  title: `${site.name} · ${site.product}`,
  description: `${site.lede} ${product.qty} jar, ₹${product.price}. Order on WhatsApp.`,
};

export const viewport: Viewport = { themeColor: "#103f3b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script below sets data-theme before React hydrates.
    <html lang="en" className={`${anek.variable} ${anekDeva.variable} ${labelFace.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{`.hero-title{opacity:1!important}`}</style>
        </noscript>
        <Smooth>
          <Stage />
          <Nav />
          {children}
        </Smooth>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
