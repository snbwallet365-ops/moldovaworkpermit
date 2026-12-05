"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STORIES } from "@/lib/data";

export default function Stories() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : Math.min(STORIES.length - 1, i + 1)));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : Math.max(0, i - 1)));
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 py-1">
        <Link href="/ro/prices/tiktok" className="flex w-[78px] shrink-0 flex-col items-center gap-1.5 text-center">
          <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-dashed border-primary text-3xl text-primary">+</span>
          <span className="text-[11.5px] font-semibold leading-tight">Adaugă JobStories</span>
        </Link>
        {STORIES.map((s, i) => (
          <button key={s.id} type="button" onClick={() => setOpen(i)} className="flex w-[78px] shrink-0 flex-col items-center gap-1.5" aria-label={`Story ${s.id}`}>
            <span className="rounded-full bg-gradient-to-tr from-[#ff8a1f] via-[#ff4d6d] to-[#1d6cf2] p-[2.5px]">
              <span className="block rounded-full bg-white p-[2px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={`Story ${s.id}`} width={64} height={64} className="h-16 w-16 rounded-full object-cover" loading="lazy" />
              </span>
            </span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="anim-fade fixed inset-0 z-[140] flex items-center justify-center bg-black/90" onClick={() => setOpen(null)}>
          <div className="relative h-full w-full max-w-[420px]" onClick={(e) => e.stopPropagation()} style={{ paddingTop: "var(--safe-top)", paddingBottom: "var(--safe-bottom)" }}>
            <div className="absolute inset-x-3 top-[calc(var(--safe-top)+10px)] z-10 flex gap-1">
              {STORIES.map((s, i) => (
                <span key={s.id} className={`h-[3px] flex-1 rounded-full ${i <= open ? "bg-white" : "bg-white/35"}`} />
              ))}
            </div>
            <button type="button" aria-label="Închide" onClick={() => setOpen(null)} className="absolute right-3 top-[calc(var(--safe-top)+22px)] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-xl text-white">
              ✕
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STORIES[open].src} alt={`Story ${STORIES[open].id}`} className="h-full w-full object-contain" />
            <button type="button" aria-label="Înapoi" className="absolute inset-y-16 left-0 w-1/3" onClick={() => setOpen(Math.max(0, open - 1))} />
            <button type="button" aria-label="Înainte" className="absolute inset-y-16 right-0 w-1/3" onClick={() => (open >= STORIES.length - 1 ? setOpen(null) : setOpen(open + 1))} />
          </div>
        </div>
      )}
    </>
  );
}
