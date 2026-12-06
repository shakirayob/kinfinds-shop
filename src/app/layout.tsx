import type { Metadata } from "next";
import shopData from "@/data/shop.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shop.kinfinds.com"),
  title: `${shopData.brandName} — 5-Chapter Home, Pet, Kitchen & Desk Playbooks`,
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
    <html lang="en">
      <body className="bg-[#faf8f5] text-stone-900 antialiased min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
