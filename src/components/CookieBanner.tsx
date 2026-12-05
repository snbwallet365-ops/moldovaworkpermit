"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RU_URL } from "@/components/Header";

const KEY = "rm_cookie";

type Prefs = { functional: boolean; analytics: boolean; marketing: boolean };

export default function CookieBanner() {
  const [banner, setBanner] = useState(false);
  const [settings, setSettings] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ functional: true, analytics: true, marketing: true });

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (!v) setBanner(true);
      else setPrefs({ functional: true, analytics: true, marketing: true, ...JSON.parse(v) });
    } catch {
      setBanner(true);
    }
    const open = () => setSettings(true);
    window.addEventListener("rm:cookies", open);
    return () => window.removeEventListener("rm:cookies", open);
  }, []);

  function save(p: Prefs) {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {}
    setPrefs(p);
    setBanner(false);
    setSettings(false);
  }

  const rows: { key: keyof Prefs | "necessary"; title: string; text: string }[] = [
    { key: "necessary", title: "Cookie-uri necesare", text: "Strict necesare pentru funcționarea site-ului și pentru efectuarea acțiunilor selectate de dvs. Mereu active." },
    { key: "functional", title: "Cookie-uri funcționale", text: "Ajută site-ul să rețină preferințele dvs. și să ofere funcții suplimentare." },
    { key: "analytics", title: "Cookie-uri de analiză", text: "Date despre interacțiunea utilizatorilor cu platforma, utilizate pentru a îmbunătăți performanța site-ului." },
    { key: "marketing", title: "Cookie-uri de marketing", text: "Ne permit să îți afișăm oportunitățile potrivite și conținut personalizat." },
  ];

  return (
    <>
      {banner && !settings && (
        <div
          className="anim-sheet fixed inset-x-3 z-[105] mx-auto max-w-[760px] rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-black/5 lg:bottom-4"
          style={{ bottom: "calc(var(--tabbar-h) + var(--safe-bottom) + 10px)" }}
          role="dialog"
          aria-label="Administrare cookies"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-bold">Administrare cookies</h2>
            <a href={RU_URL} className="text-sm font-semibold text-primary">
              RU
            </a>
          </div>
          <p className="mt-1 text-sm text-[#34364a]">Folosim cookie-uri pentru a-ți îmbunătăți experiența și personaliza conținutul.</p>
          <p className="mt-1 text-[13px] text-muted">
            <Link href="/ro/agreement#cookie-policy" className="underline">
              Politica Cookie
            </Link>
            ·
            <Link href="/ro/agreement" className="underline">
              Politica de confidențialitate
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-ghost" onClick={() => setSettings(true)}>
              Modifică setările
            </button>
            <button type="button" className="btn btn-primary" onClick={() => save({ functional: true, analytics: true, marketing: true })}>
              Acceptă toate
            </button>
          </div>
        </div>
      )}
      {settings && (
        <div className="anim-fade fixed inset-0 z-[130] flex items-end justify-center bg-black/50 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && setSettings(false)}>
          <div className="anim-sheet modal-body w-full max-w-[520px] rounded-t-3xl bg-white p-5 pb-[calc(20px+var(--safe-bottom))] sm:rounded-3xl">
            <h2 className="text-xl font-bold">Modifică cookie</h2>
            <p className="mt-1 text-sm text-[#34364a]">
              Rabota.md folosește cookie-uri pentru a-ți oferi o experiență plăcută. Vezi politica noastră de{" "}
              <Link href="/ro/agreement" className="text-primary underline" onClick={() => setSettings(false)}>
                cookies
              </Link>
              .
            </p>
            <div className="mt-4 divide-y divide-line">
              {rows.map((r) => {
                const on = r.key === "necessary" ? true : prefs[r.key];
                return (
                  <div key={r.key} className="flex items-start justify-between gap-4 py-3">
                    <div>
                      <h3 className="text-[15px] font-semibold">{r.title}</h3>
                      <p className="mt-0.5 text-[13px] leading-snug text-muted">{r.text}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      disabled={r.key === "necessary"}
                      onClick={() => r.key !== "necessary" && setPrefs((p) => ({ ...p, [r.key]: !p[r.key as keyof Prefs] }))}
                      className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-primary" : "bg-[#cfd3df]"} ${r.key === "necessary" ? "opacity-60" : ""}`}
                    >
                      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="btn btn-ghost" onClick={() => save(prefs)}>
                Salvează
              </button>
              <button type="button" className="btn btn-primary" onClick={() => save({ functional: true, analytics: true, marketing: true })}>
                Acceptă toate
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
