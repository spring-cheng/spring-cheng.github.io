"use client";
import { useRef } from "react";

const arrow = "hidden h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] backdrop-blur hover:border-accent md:flex";

export default function Screenshots({ title, images }: { title: string; images: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative mb-5">
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={`${title} screenshots`}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <li key={src} className="shrink-0 snap-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${title} screenshot ${i + 1}`}
              loading="lazy"
              draggable={false}
              className="h-[420px] w-auto rounded-2xl border border-white/10 object-cover sm:h-[480px]"
            />
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between md:flex">
          <button type="button" aria-label="Previous screenshots" onClick={() => scroll(-1)} className={`pointer-events-auto -ml-4 ${arrow}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next screenshots" onClick={() => scroll(1)} className={`pointer-events-auto -mr-4 ${arrow}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}