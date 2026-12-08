import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });

const title = "MrWaduud — Painter & muralist, Lagos";
const description =
  "MrWaduud is a Lagos painter and muralist. Bold, colourful canvases and murals about the people beneath our perceptions. Original works, murals, limited prints and commissions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — MrWaduud" },
  description,
  keywords: ["MrWaduud", "Lagos artist", "Nigerian painter", "muralist Lagos", "mural commission", "acrylic on canvas", "The Discerning", "Stolen Playgrounds"],
  openGraph: { title, description, url: site.url, siteName: "MrWaduud", type: "website", locale: "en_NG", images: [{ url: "/art/discerning-eye-1280.webp", width: 1280, height: 1280 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/art/discerning-eye-1280.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#100e0c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
