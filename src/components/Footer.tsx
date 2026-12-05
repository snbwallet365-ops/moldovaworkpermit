"use client";

import Link from "next/link";
import { CONTACTS, Logo, SocialIcons } from "@/components/Header";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-white">
      <div className="container-x py-8">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1.6fr]">
          <div>
            <Logo />
            <SocialIcons className="mt-4" />
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="https://apps.apple.com/md/app/rabota-md/id1086573431" target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5 !text-sm">
                 App Store
              </a>
              <a href="https://play.google.com/store/apps/details?id=md.rabota&hl=ro" target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5 !text-sm">
                ▶ Google Play
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-[15px] font-bold">Despre noi</h3>
            <ul className="space-y-2.5 text-[15px] text-[#34364a]">
              <li>
                <Link href="/ro/reviews" className="hover:text-primary">
                  Opiniile clienților
                </Link>
              </li>
              <li>
                <Link href="/ro/analytics" className="hover:text-primary">
                  Statistica site-ului <span className="ml-1 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-bold text-accent">New</span>
                </Link>
              </li>
              <li>
                <a href="https://blog.rabota.md/ro/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Noutăți despre piața muncii
                </a>
              </li>
              <li>
                <Link href="/ro/rules" className="hover:text-primary">
                  Termenii și Condițiile
                </Link>
              </li>
              <li>
                <Link href="/ro/agreement" className="hover:text-primary">
                  Politica protecției datelor
                </Link>
              </li>
              <li>
                <button type="button" className="hover:text-primary" onClick={() => window.dispatchEvent(new Event("rm:cookies"))}>
                  Administrare cookies
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[15px] font-bold">Contacte</h3>
            <ul className="space-y-3">
              {CONTACTS.map((c) => (
                <li key={c.num}>
                  <a href={c.href} className="block">
                    <span className="font-semibold text-primary">{c.num}</span>
                    <span className="block text-[13px] leading-snug text-muted">{c.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-line pt-4 text-[13px] text-muted">
          Rabota.md · „Mantis HR” SRL, mun. Chișinău, str. Vasile Alecsandri 11, of. 53
        </p>
      </div>
    </footer>
  );
}
