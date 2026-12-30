import type { Metadata, Viewport } from "next";
import { Cinzel, Cinzel_Decorative, Cormorant_Garamond, EB_Garamond } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import "./globals.css";
import { site } from "@/config/site";
import { defaultLocation } from "@/config/locations";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { attractionJsonLd } from "@/lib/seo";

const decorative = Cinzel_Decorative({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-cinzel-decorative", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-garamond", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Goblintown — An Immersive Fantasy Adventure in Sault Ste. Marie",
    template: "%s · Goblintown",
  },
  description: site.description,
  applicationName: "Goblintown",
  keywords: [...defaultLocation.seo.keywords, "indoor adventure attraction Ontario", "interactive fantasy adventure Canada"],
  authors: [{ name: site.company }],
  creator: site.company,
  openGraph: { siteName: "Goblintown", locale: "en_CA", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101A15",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${decorative.variable} ${cinzel.variable} ${cormorant.variable} ${garamond.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <JsonLd data={attractionJsonLd()} />
      </body>
    </html>
  );
}
