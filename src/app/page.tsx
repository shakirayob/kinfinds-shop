import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import shopData from "@/data/shop.json";
import network from "@/data/network.json";

function PinterestLogo({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

export default function ShopHomePage() {
  const { playbooks, directories } = shopData;
  const nicheBySlug = new Map(network.niches.map((n) => [n.slug, n]));

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1A17]">
      <div className="bg-[#FCE6D8] text-[#8F2D19] text-center text-[11px] sm:text-xs font-extrabold py-2 px-4 border-b border-[#F2CDB8]">
        📖 FREE 10-PAGE FLIPBOOK: Flip through the first 10 pages of any playbook free before you buy
      </div>

      <nav className="sticky top-0 z-30 bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#E8DFD3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap">
            <img
              src="/images/kinfinds-logo.png"
              alt="KinFinds Press logo"
              className="w-8 h-8 rounded-xl object-cover border border-[#E2D6C5]"
            />
            <span className="font-editorial font-bold text-base sm:text-lg text-[#1F1A17]">
              {shopData.brandName}
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-bold text-stone-600">
            <a href="#playbooks" className="hidden sm:inline hover:text-[#C85A32] whitespace-nowrap">
              Playbooks
            </a>
            <a href="https://kinfinds.com" className="hover:text-[#C85A32] whitespace-nowrap">
              KinFinds Hub
            </a>
            <a
              href="#playbooks"
              className="bg-[#C85A32] hover:bg-[#AD4924] text-white font-extrabold text-xs px-3.5 py-2 rounded-full transition whitespace-nowrap"
            >
              Read Free
            </a>
          </div>
        </div>
      </nav>

      {/* Warm Magazine Bookstore Hero */}
      <header className="relative overflow-hidden border-b border-[#E8DFD3] bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F3ECE1] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-12 items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5D8C7] text-[#9A4422] text-xs font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#C85A32]" />
              Pocket Home Playbooks · {playbooks.length} Editions Live
            </span>
            <h1 className="font-editorial font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-[#1F1A17]">
              Short, illustrated playbooks for{" "}
              <span className="italic text-[#C85A32]">calmer rooms.</span>
            </h1>
            <p className="text-stone-600 text-[15px] sm:text-lg max-w-xl leading-relaxed">
              Skip 300-page manuals. Read the first 10 illustrated 6×9 pages free right on your phone, then unlock the full 5-chapter PDF + EPUB for $4.99.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="#playbooks"
                className="inline-flex items-center gap-2 bg-[#C85A32] hover:bg-[#AD4924] text-white font-extrabold text-sm px-5 py-3 rounded-xl transition shadow-xs"
              >
                📖 Pick a Playbook to Flip →
              </a>
              <a
                href="https://kinfinds.com"
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-800 border border-[#E2D6C5] font-bold text-sm px-4 py-3 rounded-xl transition"
              >
                Product Directories
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {playbooks.map((book) => {
              const meta = nicheBySlug.get(book.nicheSlug);
              return (
                <Link
                  key={book.slug}
                  href={`/l/${book.slug}`}
                  style={{ borderColor: meta?.theme.softBorder || "#E5D8C7" }}
                  className="group bg-white border-2 rounded-2xl p-2 shadow-sm hover:shadow-lg hover:-translate-y-1 transition flex flex-col justify-between"
                >
                  <img
                    src={book.coverImage}
                    alt={`${book.title} Cover`}
                    className="w-full aspect-[2/3] object-cover rounded-xl mb-2"
                  />
                  <div className="px-0.5 space-y-0.5">
                    <span
                      style={{ color: meta?.theme.accent || "#C85A32" }}
                      className="block text-[10px] sm:text-xs font-extrabold truncate"
                    >
                      {meta?.emoji} {meta?.shortName || "5 Ch."}
                    </span>
                    <span className="block text-[10px] sm:text-[11px] font-bold text-stone-600">
                      {book.priceLabel} · Free Peek
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 flex-1 w-full">
        <section id="playbooks" className="pt-12 space-y-6 scroll-mt-20">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A32]">
              Instant PDF + EPUB
            </span>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#1F1A17] mt-1">
              Browse All 5-Chapter Playbooks
            </h2>
          </div>

          <div className="grid gap-6">
            {playbooks.map((book) => {
              const meta = nicheBySlug.get(book.nicheSlug);
              const accent = meta?.theme.accent || "#C85A32";
              const softBg = meta?.theme.softBg || "#FFF1EC";
              const softText = meta?.theme.softText || "#8F2D19";
              const softBorder = meta?.theme.softBorder || "#F5D0C5";

              return (
                <article
                  key={book.slug}
                  style={{ borderColor: softBorder }}
                  className="bg-white border-2 rounded-3xl p-5 sm:p-7 grid md:grid-cols-[200px_1fr] gap-6 sm:gap-8 shadow-2xs hover:shadow-md transition items-center"
                >
                  <Link href={`/l/${book.slug}`} className="block max-w-[180px] sm:max-w-[200px] mx-auto w-full">
                    <img
                      src={book.coverImage}
                      alt={`${book.title} Book Cover`}
                      className="w-full aspect-[2/3] object-cover rounded-2xl border border-stone-200 shadow-md hover:scale-[1.02] transition"
                    />
                  </Link>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <span
                        style={{ backgroundColor: softBg, color: softText }}
                        className="px-3 py-1 rounded-full text-xs font-extrabold"
                      >
                        {meta?.emoji} {book.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#ECF6F0] text-[#1E4A35] text-xs font-extrabold">
                        PDF + EPUB · {book.chapters.length} Chapters
                      </span>
                    </div>

                    <div>
                      <h3 className="font-editorial font-bold text-2xl text-[#1F1A17]">
                        <Link href={`/l/${book.slug}`} className="hover:underline">
                          {book.title}
                        </Link>
                      </h3>
                      <p className="text-stone-600 text-sm sm:text-base mt-1.5 leading-relaxed">
                        {book.subtitle}
                      </p>
                    </div>

                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-stone-700">
                      {book.chapters.map((ch, idx) => (
                        <li key={ch} className="flex items-start gap-2">
                          <span style={{ color: accent }} className="font-black">
                            {idx + 1}.
                          </span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-100">
                      <div>
                        <div className="text-sm sm:text-base font-extrabold text-[#1F1A17]">
                          {book.priceLabel} · First 10 Pages Free
                        </div>
                        <div className="text-xs text-stone-500 font-medium">
                          Kindle, Apple Books &amp; Printable 6×9 PDF
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <Link
                          href={`/l/${book.slug}`}
                          style={{ backgroundColor: accent }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white font-extrabold text-xs sm:text-sm hover:opacity-90 transition"
                        >
                          📖 Flip 10 Pages Free <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <a
                          href={book.checkoutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-[#FAF6F0] hover:bg-[#F1E8DC] border border-[#E2D6C5] text-[#1F1A17] font-extrabold text-xs sm:text-sm transition"
                        >
                          Buy {book.priceLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="directories" className="pt-14 pb-16 space-y-5">
          <div>
            <h2 className="font-editorial font-bold text-2xl text-[#1F1A17]">
              Free Product Directories
            </h2>
            <p className="text-stone-600 text-sm mt-0.5">
              Pair each playbook with our tested Amazon product comparisons &amp; setup guides.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <a
              href="https://kinfinds.com"
              className="bg-white border border-[#E8DFD3] hover:border-[#C85A32] rounded-2xl p-4 flex flex-col justify-between gap-3 transition"
            >
              <div>
                <h3 className="font-bold text-stone-900 text-sm">✦ KinFinds Hub</h3>
                <p className="text-xs text-stone-600 mt-1">
                  All rooms, guides &amp; playbooks in one calm home portal.
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#C85A32] inline-flex items-center gap-1">
                kinfinds.com <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {directories.map((dir) => {
              const meta = nicheBySlug.get(dir.slug);
              return (
                <a
                  key={dir.slug}
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ borderColor: meta?.theme.softBorder || "#E8DFD3" }}
                  className="bg-white border rounded-2xl p-4 flex flex-col justify-between gap-3 hover:shadow-sm transition"
                >
                  <div>
                    <h3 className="font-bold text-stone-900 text-sm">
                      {meta?.emoji} {dir.brandName}
                    </h3>
                    <p className="text-xs text-stone-600 mt-1">
                      {dir.productCount} curated picks &amp; {dir.guideCount} room guides.
                    </p>
                  </div>
                  <span
                    style={{ color: meta?.theme.accent || "#C85A32" }}
                    className="text-xs font-extrabold inline-flex items-center gap-1"
                  >
                    {dir.url.replace(/^https?:\/\//, "")} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4D9C8] bg-[#F3ECE2] py-10 text-center text-xs text-stone-600">
        <div className="max-w-6xl mx-auto px-5 space-y-4">
          <p className="font-editorial font-bold text-base text-[#1F1A17]">
            {shopData.brandName} · shop.kinfinds.com
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {network.niches
              .filter((n) => n.pinterestUrl)
              .map((n) => (
                <a
                  key={n.slug}
                  href={n.pinterestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2D6C5] hover:border-[#E60023] font-bold text-stone-800 transition"
                >
                  <PinterestLogo className="w-3.5 h-3.5 text-[#E60023]" />
                  <span>{n.shortName}</span>
                </a>
              ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 font-bold text-stone-700">
            <a href="https://kinfinds.com" className="hover:text-[#C85A32]">
              KinFinds Hub
            </a>
            {directories.map((dir) => (
              <a
                key={dir.slug}
                href={dir.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C85A32]"
              >
                {dir.brandName}
              </a>
            ))}
          </div>
          <p>© {new Date().getFullYear()} {shopData.brandName}. Secure checkout &amp; instant PDF + EPUB delivery via Gumroad.</p>
        </div>
      </footer>
    </div>
  );
}
