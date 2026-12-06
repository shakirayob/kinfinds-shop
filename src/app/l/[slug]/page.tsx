import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import shopData from "@/data/shop.json";
import network from "@/data/network.json";
import { FlipbookPreview } from "@/components/FlipbookModal";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return shopData.playbooks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const book = shopData.playbooks.find((b) => b.slug === slug);
  if (!book) return {};
  return {
    title: `${book.title} — ${shopData.brandName}`,
    description: book.subtitle,
  };
}

export default async function PlaybookPage({ params }: { params: Params }) {
  const { slug } = await params;
  const book = shopData.playbooks.find((b) => b.slug === slug);
  if (!book) notFound();

  const meta = network.niches.find((n) => n.slug === book.nicheSlug);
  const accent = meta?.theme.accent || "#C85A32";
  const softBg = meta?.theme.softBg || "#FFF1EC";
  const softText = meta?.theme.softText || "#8F2D19";
  const softBorder = meta?.theme.softBorder || "#F5D0C5";

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <nav className="sticky top-0 z-30 bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#E8DFD3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-stone-800 hover:text-[#C85A32] whitespace-nowrap">
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{shopData.brandName}</span>
          </Link>
          <div className="flex items-center gap-3">
            {book.previewPages.length > 0 && (
              <a href="#peek-strip" className="hidden sm:inline text-xs font-bold text-stone-600 hover:text-stone-900">
                10-Page Flipbook
              </a>
            )}
            <a
              href={book.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: accent }}
              className="text-white font-extrabold text-xs px-3.5 py-2 rounded-full hover:opacity-90 transition whitespace-nowrap"
            >
              Unlock {book.priceLabel} →
            </a>
          </div>
        </div>
      </nav>

      {/* Warm Editorial Playbook Hero */}
      <header
        style={{ borderBottomColor: softBorder }}
        className="border-b bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F3ECE1] py-10 sm:py-14"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[1.18fr_0.82fr] gap-8 sm:gap-10 items-center">
          <div className="space-y-4">
            <span
              style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold uppercase tracking-wider"
            >
              {meta?.emoji} {book.brandName} · {book.chapters.length}-Chapter Playbook
            </span>
            <h1 className="font-editorial font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-[#1F1A17]">
              {book.title}
            </h1>
            <p className="text-stone-600 text-[15px] sm:text-lg max-w-xl leading-relaxed">
              {book.subtitle}
            </p>
            <ul className="grid gap-2 text-sm text-stone-700 pt-1">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>Printable 6×9 PDF + EPUB for Kindle, Apple Books &amp; Kobo</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>5 practical 15-minute chapters with illustrated room checklists</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>Instant Gumroad download &amp; lifetime library access</span>
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={book.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: accent }}
                className="inline-flex items-center gap-2 text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl hover:opacity-90 transition shadow-sm"
              >
                Unlock Full Playbook — {book.priceLabel} →
              </a>
              {book.previewPages.length > 0 && (
                <a
                  href="#peek-strip"
                  className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-900 border border-[#E2D6C5] font-bold text-sm px-5 py-3.5 rounded-xl transition"
                >
                  📖 Flip 10 Pages Free
                </a>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="max-w-[260px] sm:max-w-[290px] w-full rounded-2xl overflow-hidden border-2 border-white shadow-2xl bg-white">
              <img
                src={book.coverImage}
                alt={`${book.title} Book Cover`}
                className="w-full aspect-[2/3] object-cover block"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 flex-1 w-full">
        <FlipbookPreview
          title={book.title}
          priceLabel={book.priceLabel}
          checkoutUrl={book.checkoutUrl}
          pages={book.previewPages}
        />

        {book.aplusImages?.header && (
          <section className="mt-12">
            <div className="bg-white border border-[#E8DFD3] rounded-3xl overflow-hidden grid md:grid-cols-2 items-center shadow-2xs">
              <img src={book.aplusImages.header} alt={book.title} className="w-full h-full object-cover" />
              <div className="p-6 sm:p-9 space-y-3">
                <span
                  style={{ backgroundColor: softBg, color: softText }}
                  className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider"
                >
                  Step-by-Step Room Reset
                </span>
                <h2 className="font-editorial font-bold text-2xl text-[#1F1A17]">
                  Designed for Real Everyday Homes
                </h2>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed">{book.subtitle}</p>
                <a
                  href={book.directoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: accent }}
                  className="inline-flex items-center gap-1 text-sm font-extrabold hover:underline pt-1"
                >
                  Browse {book.brandName} Product Picks <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>
        )}

        <section id="chapters" className="mt-12">
          <div className="bg-white border border-[#E8DFD3] rounded-3xl p-6 sm:p-9 shadow-2xs">
            <span
              style={{ backgroundColor: softBg, color: softText }}
              className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider"
            >
              Inside the Playbook
            </span>
            <h2 className="font-editorial font-bold text-2xl text-[#1F1A17] mt-2 mb-6">
              All {book.chapters.length} Chapters Included
            </h2>

            <div className="grid gap-3">
              {book.chapters.map((ch, idx) => (
                <div
                  key={ch}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FAF6F0] border border-[#EFE6DA]"
                >
                  <span
                    style={{ backgroundColor: accent }}
                    className="w-8 h-8 rounded-xl text-white font-black text-sm flex items-center justify-center shrink-0"
                  >
                    {idx + 1}
                  </span>
                  <h3 className="font-bold text-[#1F1A17] text-sm sm:text-base">{ch}</h3>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
              <Link href="/" className="text-sm font-bold text-stone-600 hover:text-stone-900">
                ← All {shopData.brandName} Playbooks
              </Link>
              <a
                href={book.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: accent }}
                className="px-5 py-3 rounded-xl text-white font-extrabold text-sm hover:opacity-90 transition"
              >
                Unlock Playbook — {book.priceLabel} →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4D9C8] bg-[#F3ECE2] py-8 text-center text-xs text-stone-600">
        <div className="max-w-6xl mx-auto px-5 space-y-2">
          <p className="font-editorial font-bold text-sm text-[#1F1A17]">
            {shopData.brandName} · {book.title}
          </p>
          <div className="flex flex-wrap justify-center gap-4 font-bold text-stone-700">
            <Link href="/" className="hover:text-[#C85A32]">
              All Playbooks
            </Link>
            <a href={book.directoryUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#C85A32]">
              {book.brandName}
            </a>
            <a href="https://kinfinds.com" className="hover:text-[#C85A32]">
              KinFinds Hub
            </a>
          </div>
          <p>© {new Date().getFullYear()} {shopData.brandName}. Instant digital delivery via Gumroad.</p>
        </div>
      </footer>
    </div>
  );
}
