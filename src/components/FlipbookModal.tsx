"use client";

import { useState } from "react";

type FlipbookProps = {
  title: string;
  priceLabel: string;
  checkoutUrl: string;
  pages: string[];
};

const PAGE_LABELS = [
  "1. Cover",
  "2. Title",
  "3. Contents",
  "4. Intro",
  "5. Ch. 1",
  "6. Core System",
  "7. Page 7",
  "8. Page 8",
  "9. Page 9",
  "10. Page 10",
];

export function FlipbookPreview({ title, priceLabel, checkoutUrl, pages }: FlipbookProps) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  if (!pages || pages.length === 0) return null;

  const openAt = (i: number) => {
    setIdx(Math.max(0, Math.min(pages.length - 1, i)));
    setOpen(true);
  };

  return (
    <>
      <section id="peek-strip" className="mt-12">
        <div className="bg-white border border-[#e7e2d8] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold tracking-wider uppercase">
                Free {pages.length}-Page Sample · Click Any Page to Flip
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2 text-stone-900">
                Peek Inside: First {pages.length} Pages Free Flipbook (6×9)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openAt(0)}
              className="px-4 py-2.5 rounded-xl border border-[#e7e2d8] bg-[#faf8f5] hover:border-amber-600 text-stone-900 font-bold text-sm cursor-pointer transition"
            >
              Open Full Flipbook →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {pages.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => openAt(i)}
                className="group border border-[#e7e2d8] hover:border-amber-600 rounded-xl overflow-hidden bg-white text-left cursor-pointer transition hover:-translate-y-1"
              >
                <img
                  src={src}
                  alt={`${title} ${PAGE_LABELS[i] || `Page ${i + 1}`}`}
                  loading="lazy"
                  className="w-full aspect-[6/9] object-cover block"
                />
                <div className="px-2 py-1.5 text-[11px] font-extrabold text-stone-800 bg-[#faf8f5] border-t border-[#e7e2d8] text-center">
                  {PAGE_LABELS[i] || `Page ${i + 1}`}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl border border-[#e7e2d8] w-full max-w-2xl max-h-[94dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#e7e2d8] flex items-center justify-between gap-3 bg-[#faf8f5]">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                  Interactive {pages.length}-Page Flipbook Preview
                </div>
                <div className="text-base font-extrabold text-stone-900">{title}</div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close flipbook"
                className="w-8 h-8 rounded-lg border border-[#e7e2d8] bg-white text-stone-700 font-bold text-lg cursor-pointer hover:bg-stone-100"
              >
                ×
              </button>
            </div>

            <div className="bg-[#ece7de] p-4 sm:p-6 flex flex-col items-center gap-3.5 overflow-y-auto">
              <div className="w-[min(82vw,calc(58dvh*6/9),360px)] aspect-[6/9] bg-white rounded-xl overflow-hidden border border-[#d6d0c4] shadow-xl flex items-center justify-center">
                <img
                  src={pages[idx]}
                  alt={PAGE_LABELS[idx] || `Page ${idx + 1}`}
                  className="w-full h-full object-contain block"
                />
              </div>

              <div className="flex items-center justify-center gap-3 flex-wrap">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => setIdx((v) => Math.max(0, v - 1))}
                  className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-extrabold disabled:opacity-35 cursor-pointer hover:bg-amber-600 hover:text-stone-950 transition"
                >
                  ← Prev Page
                </button>
                <span className="text-xs font-extrabold text-stone-900 min-w-[130px] text-center">
                  Page {idx + 1} / {pages.length} · {PAGE_LABELS[idx] || ""}
                </span>
                <button
                  type="button"
                  disabled={idx === pages.length - 1}
                  onClick={() => setIdx((v) => Math.min(pages.length - 1, v + 1))}
                  className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-extrabold disabled:opacity-35 cursor-pointer hover:bg-amber-600 hover:text-stone-950 transition"
                >
                  Next Page →
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto max-w-full pb-1">
                {pages.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`w-10 h-14 rounded-md overflow-hidden border-2 flex-shrink-0 cursor-pointer transition ${
                      i === idx ? "border-amber-600 opacity-100 -translate-y-0.5" : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={src} alt={`Thumb ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#faf8f5] border-t border-[#e7e2d8] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-stone-600">
                Enjoying the preview? Unlock all 5 full chapters.
              </span>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-stone-950 font-extrabold text-sm transition"
              >
                Unlock Playbook — {priceLabel} →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
