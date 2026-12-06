import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import shopData from "@/data/shop.json";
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

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#e7e2d8]">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5 font-extrabold text-stone-900 tracking-tight">
            <img
              src="/images/kinfinds-logo.png"
              alt="KinFinds Press logo"
              className="w-8 h-8 rounded-lg object-cover border border-[#e7e2d8]"
            />
            <span>{shopData.brandName}</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold text-stone-600">
            <a href="#chapters" className="hidden sm:inline hover:text-amber-700">
              {book.chapters.length} Chapters
            </a>
            {book.previewPages.length > 0 && (
              <a href="#peek-strip" className="hidden sm:inline hover:text-amber-700">
                10-Page Flipbook
              </a>
            )}
            <a
              href={book.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-600 hover:bg-amber-700 text-stone-950 font-extrabold text-xs px-3.5 py-2 rounded-xl transition"
            >
              Unlock {book.priceLabel} →
            </a>
          </div>
        </div>
      </nav>

      <header className="bg-[#141210] text-[#faf8f5] border-b border-stone-800 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold tracking-widest uppercase mb-4">
              Instant Digital Download · {book.chapters.length}-Chapter PDF + EPUB
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4">
              {book.title}
            </h1>
            <p className="text-stone-300 text-base sm:text-lg max-w-xl mb-5">{book.subtitle}</p>
            <ul className="grid gap-2 text-sm text-stone-200 mb-7">
              <li>
                <span className="text-amber-400 font-black mr-2">✓</span>
                Printable PDF for home &amp; EPUB for Kindle, Apple Books, or Kobo
              </li>
              <li>
                <span className="text-amber-400 font-black mr-2">✓</span>
                {book.chapters.length} focused chapters curated by {book.brandName}
              </li>
              <li>
                <span className="text-amber-400 font-black mr-2">✓</span>
                Instant checkout &amp; lifetime re-download via Gumroad
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={book.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-base px-6 py-3.5 rounded-xl transition"
              >
                Unlock Full Playbook — {book.priceLabel} →
              </a>
              {book.previewPages.length > 0 && (
                <a
                  href="#peek-strip"
                  className="inline-flex items-center gap-2 bg-[#201d19] hover:bg-stone-800 text-stone-100 border border-stone-700 font-bold text-sm px-5 py-3.5 rounded-xl transition"
                >
                  📖 Preview First {book.previewPages.length} Pages Free
                </a>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="max-w-[300px] w-full rounded-2xl overflow-hidden border border-stone-700 shadow-2xl bg-stone-900">
              <img
                src={book.coverImage}
                alt={`${book.title} Book Cover`}
                className="w-full aspect-[6/9] object-cover block"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 pb-16 flex-1 w-full">
        <FlipbookPreview
          title={book.title}
          priceLabel={book.priceLabel}
          checkoutUrl={book.checkoutUrl}
          pages={book.previewPages}
        />

        {book.aplusImages?.header && (
          <section className="mt-12">
            <div className="bg-white border border-[#e7e2d8] rounded-3xl overflow-hidden grid md:grid-cols-2 items-center shadow-sm">
              <img src={book.aplusImages.header} alt={book.title} className="w-full h-full object-cover" />
              <div className="p-7 sm:p-9">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider mb-3">
                  Practical Visual System
                </span>
                <h2 className="text-2xl font-extrabold text-stone-900 mb-3">Built for Real Everyday Spaces</h2>
                <p className="text-stone-600 text-sm sm:text-base mb-5">{book.subtitle}</p>
                <a
                  href={book.directoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-extrabold text-amber-700 hover:underline"
                >
                  Explore {book.brandName} Picks →
                </a>
              </div>
            </div>
          </section>
        )}

        <section id="chapters" className="mt-12">
          <div className="bg-white border border-[#e7e2d8] rounded-3xl p-6 sm:p-9 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider">
              {book.chapters.length}-Chapter Quick-Read Outline
            </span>
            <h2 className="text-2xl font-extrabold text-stone-900 mt-2 mb-6">
              What You&apos;ll Learn in {book.chapters.length} Short Chapters
            </h2>

            <div className="grid gap-3">
              {book.chapters.map((ch, idx) => (
                <div
                  key={ch}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#faf8f5] border border-[#e7e2d8]"
                >
                  <span className="w-8 h-8 rounded-xl bg-amber-600 text-stone-950 font-black text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <h3 className="font-bold text-stone-900 text-base">{ch}</h3>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-[#e7e2d8] flex flex-wrap items-center justify-between gap-4">
              <Link href="/" className="text-sm font-bold text-stone-600 hover:text-stone-900">
                ← All KinFinds Press Playbooks
              </Link>
              <a
                href={book.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-stone-950 font-extrabold text-sm transition"
              >
                Unlock Playbook — {book.priceLabel} →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e7e2d8] bg-[#f3efe8] py-8 text-center text-xs text-stone-600">
        <div className="max-w-6xl mx-auto px-5">
          <p>
            <strong className="text-stone-900">{shopData.brandName}</strong> · {book.title}
          </p>
          <div className="flex flex-wrap justify-center gap-4 my-3 font-bold text-stone-800">
            <Link href="/" className="hover:text-amber-700">
              All Playbooks
            </Link>
            <a href={book.directoryUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">
              {book.brandName}
            </a>
            <a href="https://kinfinds.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">
              KinFinds Hub
            </a>
          </div>
          <p>© {new Date().getFullYear()} {shopData.brandName}. Instant digital delivery via Gumroad.</p>
        </div>
      </footer>
    </div>
  );
}
