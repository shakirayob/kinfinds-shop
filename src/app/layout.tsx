import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import shopData from "@/data/shop.json";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["600", "700", "800"],
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shop.kinfinds.com"),
  title: `${shopData.brandName} — 5-Chapter Pocket Playbooks`,
  description: shopData.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: shopData.brandName,
    url: "https://shop.kinfinds.com",
    description: shopData.tagline,
  };

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-[#FAF6F0] text-[#1F1A17] antialiased min-h-screen selection:bg-[#FCE5D8] selection:text-[#8F2D19]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <Script src="https://gumroad.com/js/gumroad.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
