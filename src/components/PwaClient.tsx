"use client";

import { useEffect, useState } from "react";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export default function PwaClient() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    if (standalone) return;
    try {
      if (localStorage.getItem("rm_install_dismissed")) return;
    } catch {}

    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (isIOS && isSafari) t = setTimeout(() => setIosHint(true), 6000);

    const onBip = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
    };
    window.addEventListener("beforeinstallprompt", onBip);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBip);
      if (t) clearTimeout(t);
    };
  }, []);

  function dismiss() {
    setIosHint(false);
    setDeferred(null);
    try {
      localStorage.setItem("rm_install_dismissed", "1");
    } catch {}
  }

  if (!iosHint && !deferred) return null;

  return (
    <div
      className="anim-sheet fixed inset-x-3 z-[100] mx-auto max-w-[460px] rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-black/5 lg:hidden"
      style={{ bottom: "calc(var(--tabbar-h) + var(--safe-bottom) + 10px)" }}
      role="dialog"
      aria-label="Instalează aplicația"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-2xl font-extrabold text-white">r</div>
        <div className="min-w-0 flex-1">
          <p className="font-bold">Rabota.md pe ecranul principal</p>
          {iosHint ? (
            <p className="mt-0.5 text-[13px] leading-snug text-muted">
              Apasă{" "}
              <svg className="inline -mt-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d6cf2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>{" "}
              apoi „Adaugă pe ecranul principal”.
            </p>
          ) : (
            <p className="mt-0.5 text-[13px] leading-snug text-muted">Instalează aplicația pentru acces rapid la joburi.</p>
          )}
        </div>
        <button type="button" aria-label="Închide" onClick={dismiss} className="-mr-1 -mt-1 flex h-8 w-8 items-center justify-center text-muted">
          ✕
        </button>
      </div>
      {deferred && (
        <button
          type="button"
          className="btn btn-primary mt-3 w-full"
          onClick={async () => {
            await deferred.prompt();
            await deferred.userChoice;
            dismiss();
          }}
        >
          Instalează
        </button>
      )}
    </div>
  );
}
