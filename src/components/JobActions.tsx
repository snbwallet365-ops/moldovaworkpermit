"use client";

import { useApp } from "@/components/AppProvider";

export default function JobActions({ id, title }: { id: number; title: string }) {
  const { openApply, favs, toggleFav, toast } = useApp();
  const fav = favs.includes(id);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copiat");
    } catch {
      toast(url);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn btn-primary flex-1 sm:flex-none sm:px-10" onClick={() => openApply({ id, title })}>
        Aplică
      </button>
      <button
        type="button"
        className="btn btn-ghost"
        aria-pressed={fav}
        onClick={() => {
          toggleFav(id);
          toast(fav ? "Eliminat din salvate" : "Salvat");
        }}
      >
        {fav ? "❤️" : "🤍"} <span className="hidden sm:inline">Salvează</span>
      </button>
      <button type="button" className="btn btn-ghost" onClick={share}>
        ⤴︎ <span className="hidden sm:inline">Distribuie</span>
      </button>
    </div>
  );
}
