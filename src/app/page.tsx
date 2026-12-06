import Link from "next/link";
import shopData from "@/data/shop.json";

export default function ShopHomePage() {
  const { playbooks, directories } = shopData;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <div className="bg-stone-950 text-amber-200 text-center text-xs font-bold py-2.5 px-4 border-b border-stone-800">
        <span className="uppercase tracking-wider text-amber-400 mr-2">Free 10-Page Flipbook Preview:</span>
        Read the first 10 pages of every 5-Chapter Playbook free before you unlock
      </div>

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
          <div className="flex items-center gap-5 text-sm font-semibold text-stone-600">
            <a href="#playbooks" className="hover:text-amber-700">Playbooks</a>
            <a href="#directories" className="hidden sm:inline hover:text-amber-700">Directories</a>
            <a href="https://kinfinds.com" target="_blank" rel="noopener noreferrer" className="hidden sm:inline hover:text-amber-700">
              KinFinds Hub
            </a>
            <a
              href="#playbooks"
              className="bg-amber-600 hover:bg-amber-700 text-stone-950 font-extrabold text-xs px-3.5 py-2 rounded-xl transition"
            >
              Free Preview
            </a>
          </div>
        </div>
      </nav>

      <header className="bg-[#141210] text-[#faf8f5] border-b border-stone-800 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold tracking-widest uppercase mb-4">
              KinFinds Digital Playbook Store · {playbooks.length} Playbooks Live
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4">
              5-Chapter Playbooks Built for Calmer, Tidier Homes
            </h1>
            <p className="text-stone-300 text-base sm:text-lg max-w-xl mb-6">
              Skip bloated 300-page manuals. Flip through our first 10 illustrated 6×9 pages free, then unlock the full PDF + EPUB playbook when you love it.
            </p>
            <div className="flex flex-wrap gap-3 mb-5">
              <a
                href="#playbooks"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm px-6 py-3.5 rounded-xl transition"
              >
                📖 Read Free 10-Page Flipbooks →
              </a>
              <a
                href="https://kinfinds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#201d19] hover:bg-stone-800 text-stone-100 border border-stone-700 font-bold text-sm px-5 py-3.5 rounded-xl transition"
              >
                Explore KinFinds Hub
              </a>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-stone-400">
              <span>✓ Free 10-Page 6×9 Flipbook</span>
              <span>✓ Printable Checklists</span>
              <span>✓ Kindle &amp; Apple Books Ready</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {playbooks.map((book) => (
              <Link
                key={book.slug}
                href={`/l/${book.slug}`}
                className="group bg-[#201d19] border border-stone-800 hover:border-amber-500/60 rounded-2xl p-2 transition hover:-translate-y-1"
              >
                <img
                  src={book.coverImage}
                  alt={`${book.title} Cover`}
                  className="w-full aspect-[6/9] object-cover rounded-xl mb-2"
                />
                <div className="flex flex-col gap-0.5 px-1">
                  <span className="text-[11px] font-bold text-stone-200 truncate">{book.shortLabel}</span>
                  <span className="text-[11px] font-extrabold text-amber-400">{book.priceLabel} · Preview</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 flex-1 w-full">
        <section id="playbooks" className="pt-14">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Available 5-Chapter Playbooks
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-1">
              Click any cover or button to preview the 10-page flipbook free and get instant PDF + EPUB delivery via Gumroad.
            </p>
          </div>

          <div className="grid gap-6">
            {playbooks.map((book) => (
              <article
                key={book.slug}
                className="bg-white border border-[#e7e2d8] rounded-3xl p-5 sm:p-7 grid md:grid-cols-[220px_1fr] gap-6 sm:gap-8 shadow-sm items-center"
              >
                <Link href={`/l/${book.slug}`} className="block max-w-[220px] mx-auto w-full">
                  <img
                    src={book.coverImage}
                    alt={`${book.title} Book Cover`}
                    className="w-full aspect-[6/9] object-cover rounded-2xl border border-[#e7e2d8] shadow-md hover:scale-[1.01] transition"
                  />
                </Link>

                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
                      {book.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
                      PDF + EPUB · {book.chapters.length} Chapters
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 mb-2">
                    <Link href={`/l/${book.slug}`} className="hover:text-amber-700 transition">
                      {book.title}
                    </Link>
                  </h3>

                  <p className="text-stone-600 text-sm sm:text-base mb-4">{book.subtitle}</p>

                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-6 text-xs sm:text-sm font-semibold text-stone-700">
                    {book.chapters.map((ch, idx) => (
                      <li key={ch} className="flex items-start gap-2">
                        <span className="text-amber-700 font-black">{idx + 1}.</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#e7e2d8]">
                    <div>
                      <div className="text-base font-extrabold text-stone-900">
                        {book.priceLabel} · Free 10-Page Preview
                      </div>
                      <div className="text-xs text-stone-500 font-medium">
                        6×9 Illustrated Flipbook · Instant Gumroad Checkout
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href={`/l/${book.slug}`}
                        className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-extrabold text-sm transition"
                      >
                        📖 Read Free Flipbook →
                      </Link>
                      <a
                        href={book.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-stone-950 font-extrabold text-sm transition"
                      >
                        Buy {book.priceLabel}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="directories" className="pt-14 pb-16">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">
              Connected KinFinds Directories
            </h2>
            <p className="text-stone-600 text-sm mt-1">
              Explore our free product comparison directories and guides across every niche.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#e7e2d8] rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-stone-900 mb-1">KinFinds Hub</h3>
                <p className="text-xs text-stone-600">
                  Our central editorial portal connecting every niche directory and digital playbook.
                </p>
              </div>
              <a
                href="https://kinfinds.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-extrabold text-amber-700 hover:underline"
              >
                kinfinds.com →
              </a>
            </div>

            {directories.map((dir) => (
              <div
                key={dir.slug}
                className="bg-white border border-[#e7e2d8] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-extrabold text-stone-900 mb-1">{dir.brandName}</h3>
                  <p className="text-xs text-stone-600">
                    {dir.productCount} curated picks &amp; {dir.guideCount} practical guides.
                  </p>
                </div>
                <a
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-amber-700 hover:underline"
                >
                  {dir.url.replace(/^https?:\/\//, "")} →
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e7e2d8] bg-[#f3efe8] py-8 text-center text-xs text-stone-600">
        <div className="max-w-6xl mx-auto px-5">
          <p>
            <strong className="text-stone-900">{shopData.brandName}</strong> · shop.kinfinds.com
          </p>
          <div className="flex flex-wrap justify-center gap-4 my-3 font-bold text-stone-800">
            <a href="https://kinfinds.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">
              KinFinds Hub
            </a>
            {directories.map((dir) => (
              <a
                key={dir.slug}
                href={dir.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-700"
              >
                {dir.brandName}
              </a>
            ))}
          </div>
          <p>© {new Date().getFullYear()} {shopData.brandName}. Instant digital delivery via Gumroad.</p>
        </div>
      </footer>
    </div>
  );
}
