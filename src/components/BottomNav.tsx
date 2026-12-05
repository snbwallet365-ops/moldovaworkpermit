"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";

const I = {
  home: "M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9z",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  user: "M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 21a8 8 0 0116 0",
};

function Ico({ d, active }: { d: string; active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.14 : 0} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function BottomNav() {
  const path = usePathname();
  const { user } = useApp();
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSheet(false);
  }, [path]);

  const items = [
    { href: "/ro", label: "Acasă", d: I.home, active: path === "/ro" },
    { href: "/ro/vacancies", label: "Rubrici", d: I.grid, active: path.startsWith("/ro/vacancies") && !path.startsWith("/ro/vacancies/cities") },
  ];
  const items2 = [
    { href: "/ro/vacancies/cities", label: "Orașe", d: I.pin, active: path.startsWith("/ro/vacancies/cities") },
    { href: user ? "/ro/profile" : "/ro/login", label: "Profil", d: I.user, active: path === "/ro/profile" || path === "/ro/login" || path.startsWith("/ro/registration") && !path.startsWith("/ro/registration/cv") && !path.startsWith("/ro/registration/vacancy") },
  ];

  return (
    <>
      {sheet && (
        <div className="fixed inset-0 z-[90] lg:hidden" onClick={() => setSheet(false)}>
          <div className="anim-fade absolute inset-0 bg-black/45" />
          <div
            className="anim-sheet absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-4"
            style={{ paddingBottom: "calc(var(--tabbar-h) + var(--safe-bottom) + 16px)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#d9dce6]" />
            <p className="mb-3 text-center text-lg font-bold">Adaugă</p>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/ro/registration/cv" className="btn btn-ghost !flex-col !py-5 !gap-2">
                <span className="text-2xl">📄</span>
                Creează CV
              </Link>
              <Link href="/ro/registration/vacancy" className="btn btn-primary !flex-col !py-5 !gap-2">
                <span className="text-2xl">💼</span>
                Adaugă anunț
              </Link>
            </div>
          </div>
        </div>
      )}
      <nav
        className="fixed inset-x-0 bottom-0 z-[95] border-t border-line bg-white/95 backdrop-blur lg:hidden"
        style={{ paddingBottom: "var(--safe-bottom)" }}
        aria-label="Navigare"
      >
        <ul className="mx-auto grid max-w-xl grid-cols-5" style={{ height: "var(--tabbar-h)" }}>
          {items.map((it) => (
            <li key={it.label}>
              <Link href={it.href} className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${it.active ? "text-primary" : "text-muted"}`}>
                <Ico d={it.d} active={it.active} />
                {it.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => setSheet((v) => !v)} className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted" aria-expanded={sheet}>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition ${sheet ? "rotate-45" : ""}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              Adaugă
            </button>
          </li>
          {items2.map((it) => (
            <li key={it.label}>
              <Link href={it.href} className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${it.active ? "text-primary" : "text-muted"}`}>
                <Ico d={it.d} active={it.active} />
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
