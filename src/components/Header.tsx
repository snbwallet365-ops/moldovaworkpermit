"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/AppProvider";
import SearchBar from "@/components/SearchBar";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/ro" className={`inline-flex items-baseline text-[26px] font-extrabold tracking-tight ${className}`} aria-label="Rabota.md">
      <span className="text-ink">rabota</span>
      <span className="text-primary">.md</span>
    </Link>
  );
}

export const RU_URL = "https://www.rabota.md/ru/";

export const CONTACTS = [
  { href: "tel:+373 696-19917", num: "+373 696-19917", text: "Ala și Vladimir - manageri relații cu clienții" },
  { href: "tel:+37322921095", num: "022 92-10-95", text: "Moderatorul Svetlana — întrebări referitoare la anunțuri și CV" },
  { href: "tel:+37322921058", num: "022 92-10-58", text: "Contabilitatea: Ala și Elena - întrebări referitoare la plăți, conturi și acte de verificare" },
  { href: "mailto:rabota@rabota.md", num: "rabota@rabota.md", text: "Acceptăm E-mailuri 24/24" },
];

export const SOCIALS = [
  { href: "https://www.facebook.com/Rabota.md", label: "Facebook", d: "M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" },
  { href: "https://www.instagram.com/rabota.md/", label: "Instagram", d: "M12 8.2a3.8 3.8 0 100 7.6 3.8 3.8 0 000-7.6zm0 6.2a2.4 2.4 0 110-4.8 2.4 2.4 0 010 4.8zM16.2 7a.9.9 0 100 1.8.9.9 0 000-1.8zM7.5 3h9A4.5 4.5 0 0121 7.5v9a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 16.5v-9A4.5 4.5 0 017.5 3zm0 1.5A3 3 0 004.5 7.5v9a3 3 0 003 3h9a3 3 0 003-3v-9a3 3 0 00-3-3h-9z" },
  { href: "https://t.me/Rabota_md", label: "Telegram", d: "M20.7 4.4L3.5 11c-1.2.5-1.2 1.2-.2 1.5l4.4 1.4 1.7 5.2c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2 4.4 3.2c.8.4 1.4.2 1.6-.7L21.9 5.5c.3-1.1-.4-1.6-1.2-1.1zM9 13.6l8.5-5.3c.4-.3.8-.1.5.2l-7 6.3-.3 3.1L9 13.6z" },
  { href: "https://www.youtube.com/user/RabotaMD/videos", label: "YouTube", d: "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" },
  { href: "https://www.linkedin.com/company/rabota-md/", label: "LinkedIn", d: "M6.9 8.9H3.7V20h3.2V8.9zM5.3 4a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.3 13.4c0-3-1.6-4.7-4-4.7-1.3 0-2.2.7-2.6 1.4V8.9h-3.1V20h3.2v-6c0-1.5.6-2.5 1.9-2.5s1.7 1 1.7 2.5v6h3.2l-.3-6.6z" },
];

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f7] text-ink transition hover:bg-primary hover:text-white">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d={s.d} />
          </svg>
        </a>
      ))}
    </div>
  );
}

const SEARCH_MENU = [
  { href: "/ro/vacancies", label: "După rubrici" },
  { href: "/ro/vacancies/companies", label: "După companii" },
  { href: "/ro/jobs", label: "După profesii" },
  { href: "/ro/vacancies/cities", label: "După orașe" },
  { href: "/ro/jobs/chisinau", label: "În Chișinău" },
  { href: "/ro/all", label: "Joburi curente" },
  { href: "/ro/subscribe", label: "Joburi pe E-mail" },
  { href: "/ro/registration/cv", label: "Creează CV" },
];

const COMPANY_MENU: { href: string; label: string; badge?: string; ext?: boolean; sub?: string }[] = [
  { href: "/ro/prices/vip", label: "VIP joburi", badge: "Popular" },
  { href: "/ro/prices/brand", label: "Premium joburi" },
  { href: "/ro/prices/cv", label: "Acces la baza de CV-uri" },
  { href: "/ro/prices", label: "Prețuri și servicii" },
  { href: "/ro/reviews", label: "Opiniile clienților", sub: "+1 recenzie nouă" },
  { href: "/ro/analytics", label: "Statistica site-ului", badge: "New" },
  { href: "https://www.mantis.md/ro/", label: "Recrutare personal", ext: true },
  { href: "/ro/registration/vacancy", label: "Adaugă anunț" },
];

function Dropdown({ label, items, wide }: { label: string; items: typeof COMPANY_MENU; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [path]);
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" className="flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-semibold hover:text-primary" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {label}
        <svg width="10" height="6" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className={`anim-fade absolute left-0 top-full z-50 ${wide ? "w-72" : "w-64"} pt-1`}>
          <div className="card overflow-hidden py-2 shadow-xl">
            {items.map((it) =>
              it.ext ? (
                <a key={it.href + it.label} href={it.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-4 py-2.5 text-[15px] hover:bg-[#f3f6fd] hover:text-primary">
                  {it.label}
                </a>
              ) : (
                <Link key={it.href + it.label} href={it.href} className="flex items-center justify-between gap-2 px-4 py-2.5 text-[15px] hover:bg-[#f3f6fd] hover:text-primary">
                  <span>{it.label}</span>
                  {(it.badge || it.sub) && <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-bold text-accent">{it.badge || it.sub}</span>}
                </Link>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { user } = useApp();
  const router = useRouter();
  const path = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDrawer(false);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setDrawer(false);
    router.push("/ro");
    router.refresh();
  }

  const jobsMenu = SEARCH_MENU.map((m) => ({ ...m }));

  return (
    <header className="sticky top-0 z-40 bg-white" style={{ paddingTop: "var(--safe-top)" }}>
      <Link href="/ro/prices" className="block bg-[#121223] px-3 py-2 text-center text-[12.5px] font-medium text-white sm:text-[13.5px]">
        🎄Publică un anunț VIP în decembrie și primești +15 zile cadou!
      </Link>

      {/* desktop utility row */}
      <div className="hidden border-b border-line bg-[#f5f7fb] lg:block">
        <div className="container-x flex h-9 items-center justify-between text-[13px]">
          <a href="tel:+373 696-19917" className="font-semibold hover:text-primary">
            +373 696-19917
          </a>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link href="/ro/profile" className="font-semibold hover:text-primary">
                  {user.name}
                </Link>
                <button type="button" onClick={logout} className="hover:text-primary">
                  Ieșire
                </button>
              </>
            ) : (
              <>
                <Link href="/ro/login" title="Adaugă" className="hover:text-primary">
                  Intră în cont
                </Link>
                <Link href="/ro/registration" title="Cont nou" className="hover:text-primary">
                  Cont nou
                </Link>
              </>
            )}
            <a href={RU_URL} className="font-semibold hover:text-primary">
              RU
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-line">
        <div className="container-x flex h-14 items-center justify-between gap-3 lg:h-[68px]">
          <div className="flex items-center gap-6">
            <Logo />
            <nav className="hidden items-center lg:flex">
              <Dropdown label="Caut de lucru" items={jobsMenu} />
              <Link href="/ro/resumes" className="rounded-lg px-3 py-2 text-[15px] font-semibold hover:text-primary">
                Baza de CV
              </Link>
              <Dropdown label="Pentru companii" items={COMPANY_MENU} wide />
              <a href="https://blog.rabota.md/ro/" target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-[15px] font-semibold hover:text-primary">
                Noutăți despre piața muncii
              </a>
            </nav>
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/ro/registration/cv" className="btn btn-ghost">
              Creează CV
            </Link>
            <Link href="/ro/registration/vacancy" className="btn btn-primary">
              Adaugă anunț
            </Link>
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <a href="tel:+373 696-19917" aria-label="+373 696-19917" className="flex h-10 w-10 items-center justify-center rounded-full text-ink active:bg-[#eef1f7]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
            </a>
            <button type="button" aria-label="Meniu" onClick={() => setDrawer(true)} className="flex h-10 w-10 items-center justify-center rounded-full active:bg-[#eef1f7]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="anim-fade absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <aside className="absolute right-0 top-0 flex h-full w-[86%] max-w-[360px] flex-col bg-white shadow-2xl" style={{ animation: "sheet-up 0s", paddingTop: "var(--safe-top)" }}>
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <Logo />
              <button type="button" aria-label="Închide" onClick={() => setDrawer(false)} className="flex h-10 w-10 items-center justify-center rounded-full active:bg-[#eef1f7]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 pb-[calc(20px+var(--safe-bottom))]">
              <div className="grid grid-cols-2 gap-2">
                <Link href="/ro/registration/cv" className="btn btn-ghost">
                  Creează CV
                </Link>
                <Link href="/ro/registration/vacancy" className="btn btn-primary">
                  Adaugă anunț
                </Link>
              </div>
              <ul className="mt-3 text-[16px] font-medium">
                <li className="border-b border-line">
                  {user ? (
                    <div className="flex items-center justify-between py-3.5">
                      <Link href="/ro/profile" className="font-semibold text-primary">
                        {user.name}
                      </Link>
                      <button type="button" onClick={logout} className="text-sm text-muted">
                        Ieșire
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 py-3.5">
                      <Link href="/ro/registration" title="Cont nou" className="text-primary">
                        Cont nou
                      </Link>
                      <Link href="/ro/login" className="text-primary">
                        Intră în cont
                      </Link>
                    </div>
                  )}
                </li>
                <li className="border-b border-line">
                  <Link href="/ro" className="block py-3.5">
                    Principala
                  </Link>
                </li>
                <li className="border-b border-line">
                  <button type="button" className="flex w-full items-center justify-between py-3.5" onClick={() => setSub(sub === "jobs" ? null : "jobs")}>
                    Caut de lucru <span className={`text-xs transition ${sub === "jobs" ? "rotate-180" : ""}`}>▼</span>
                  </button>
                  {sub === "jobs" && (
                    <ul className="pb-2 pl-3 text-[15px] text-[#34364a]">
                      {SEARCH_MENU.map((m) => (
                        <li key={m.label}>
                          <Link href={m.href} className="block py-2.5">
                            {m.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li className="border-b border-line">
                  <Link href="/ro/resumes" className="block py-3.5">
                    Baza de CV
                  </Link>
                </li>
                <li className="border-b border-line">
                  <Link href="/ro/prices" className="block py-3.5">
                    Prețuri și servicii
                  </Link>
                </li>
                <li className="border-b border-line">
                  <button type="button" className="flex w-full items-center justify-between py-3.5" onClick={() => setSub(sub === "co" ? null : "co")}>
                    Pentru companii <span className={`text-xs transition ${sub === "co" ? "rotate-180" : ""}`}>▼</span>
                  </button>
                  {sub === "co" && (
                    <ul className="pb-2 pl-3 text-[15px] text-[#34364a]">
                      {COMPANY_MENU.map((m) => (
                        <li key={m.label}>
                          {m.ext ? (
                            <a href={m.href} target="_blank" rel="noopener noreferrer" className="block py-2.5">
                              {m.label}
                            </a>
                          ) : (
                            <Link href={m.href} className="block py-2.5">
                              {m.label} {(m.badge || m.sub) && <span className="ml-1 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-bold text-accent">{m.badge || m.sub}</span>}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li className="border-b border-line">
                  <a href="https://blog.rabota.md/ro/" target="_blank" rel="noopener noreferrer" className="block py-3.5">
                    Noutăți despre piața muncii
                  </a>
                </li>
                <li className="border-b border-line">
                  <a href={RU_URL} className="block py-3.5">
                    Limba site-ului <b className="text-primary">RU</b>
                  </a>
                </li>
              </ul>
              <ul className="mt-4 space-y-3">
                {CONTACTS.map((c) => (
                  <li key={c.num}>
                    <a href={c.href} className="block">
                      <span className="font-semibold text-primary">{c.num}</span>
                      <span className="block text-[13px] leading-snug text-muted">{c.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <SocialIcons className="mt-5" />
            </div>
          </aside>
        </div>
      )}

      <div className="border-b border-line bg-white py-3 lg:py-4">
        <div className="container-x">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
