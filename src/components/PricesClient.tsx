"use client";

import Link from "next/link";
import { useState } from "react";
import { PriceForm } from "@/components/Forms";

type Opt = { months: string; price: string; save?: string; old?: string; rate?: string; popular?: boolean };

const VIP: Record<number, Opt[]> = {
  10: [
    { months: "2 săptămâni", price: "1 490 lei" },
    { months: "1 lună", price: "2 390 lei", save: "Economie 20%", old: "2 980 lei", popular: true },
    { months: "3 luni", price: "6 890 lei", save: "Economie 29%", old: "9 685 lei" },
    { months: "12 luni", price: "24 390 lei", save: "Economie 37%", old: "38 740 lei", rate: "În rate: 2190 mdl/lună" },
  ],
  20: [
    { months: "2 săptămâni", price: "1 990 lei" },
    { months: "1 lună", price: "3 190 lei", save: "Economie 20%", old: "3 980 lei" },
    { months: "3 luni", price: "9 190 lei", save: "Economie 29%", old: "12 935 lei", popular: true },
    { months: "12 luni", price: "32 590 lei", save: "Economie 37%", old: "51 740 lei", rate: "În rate: 2890 mdl/lună" },
  ],
  30: [
    { months: "2 săptămâni", price: "2 490 lei" },
    { months: "1 lună", price: "3 990 lei", save: "Economie 20%", old: "4 980 lei" },
    { months: "3 luni", price: "11 490 lei", save: "Economie 29%", old: "16 185 lei", popular: true },
    { months: "12 luni", price: "40 790 lei", save: "Economie 37%", old: "64 740 lei", rate: "În rate: 3590 mdl/lună" },
  ],
};

const PREMIUM: Record<number, Opt[]> = {
  10: [
    { months: "1 lună", price: "2 990 lei", popular: true },
    { months: "3 luni", price: "8 290 lei", save: "Economie 7%" },
    { months: "6 luni", price: "16 090 lei", save: "Economie 10%" },
    { months: "12 luni", price: "30 490 lei", save: "Economie 15%", rate: "În rate: 2740 mdl/lună" },
  ],
  20: [
    { months: "1 lună", price: "3 690 lei" },
    { months: "3 luni", price: "10 290 lei", save: "Economie 7%" },
    { months: "6 luni", price: "19 890 lei", save: "Economie 10%", popular: true },
    { months: "12 luni", price: "37 590 lei", save: "Economie 15%", rate: "În rate: 3380 mdl/lună" },
  ],
  30: [
    { months: "1 lună", price: "4 490 lei" },
    { months: "3 luni", price: "12 490 lei", save: "Economie 7%" },
    { months: "6 luni", price: "24 190 lei", save: "Economie 10%", popular: true },
    { months: "12 luni", price: "45 790 lei", save: "Economie 15%", rate: "În rate: 4110 mdl/lună" },
  ],
};

const FEATURES_STD = [
  "Publicarea limitată pe site Rabota.md și Lucru.md",
  "Publicarea limitată în aplicația JobJob.md",
  "Plasare limitată — Se afișează sub VIP anunțuri",
  "*Primul gratuit. Următoarele - 4 MDL",
];
const FEATURES_VIP = [
  "Publicare pe site Rabota.md și Lucru.md — Inclusiv în aplicațiile iOS/Android",
  "Publicare în aplicația JobJob.md — 200K+ descărcări",
  "Newsletter către candidați pasivi",
  "Publicare pe prima pagină în căutare și rubricile potrivite",
  "Anunțuri cu logo-ul companiei",
  "Ridicări gratuite: 20 pe lună",
  "Acces gratuit la baza de CV: 30 pe lună",
  "Anunțuri pe hartă în aplicațiile mobile",
  "Acces nelimitat la Scoring CV — Puncte forte/Limitări ale candidaților",
  "Posibilitatea de a seta ridicarea automată a anunțurilor la fiecare 5 minute",
];
const FEATURES_PREMIUM = [
  "Publicare pe site Rabota.md și Lucru.md — Inclusiv în aplicațiile iOS/Android",
  "Publicare în aplicația JobJob.md — 200K+ descărcări",
  "Newsletter către candidați pasivi",
  "Publicare pe prima pagină în căutare și rubricile potrivite",
  "Anunțuri cu logo-ul companiei",
  "Ridicări gratuite: 40 pe lună",
  "Acces gratuit la baza de CV: 60 pe lună",
  "Anunțuri pe hartă în aplicațiile mobile",
  "Acces nelimitat la Scoring CV — Puncte forte/Limitări ale candidaților",
  "Employer Branding — Foto, video, beneficiile companiei",
  "Integrare cu ATS/CTS",
  "Posibilitatea de a seta ridicarea automată a anunțurilor la fiecare 1 minut",
  "Etichetă vizibilă care va evidenția compania dvs.",
  "Anunțuri cu pozele companiei direct în căutare și rubrici",
];

export type PricesMode = "all" | "vip" | "brand" | "cv" | "tiktok";

function Table({ title, data, kind, onPick }: { title: string; data: Record<number, Opt[]>; kind: string; onPick: (p: string) => void }) {
  const [tier, setTier] = useState(10);
  return (
    <section className="card mt-5 p-4 lg:p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#eef1f7] p-1 text-sm font-semibold">
        {[10, 20, 30].map((n) => (
          <button key={n} type="button" onClick={() => setTier(n)} className={`rounded-lg py-2.5 ${tier === n ? "bg-white shadow" : "text-muted"}`}>
            Până la {n} joburi
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {data[tier].map((o) => (
          <div key={o.months} className={`relative rounded-2xl border p-4 ${o.popular ? "border-primary ring-2 ring-primary/20" : "border-line"}`}>
            {o.popular && <span className="absolute -top-2.5 right-3 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-white">Popular</span>}
            <p className="text-2xl font-extrabold">{o.months.split(" ")[0]}</p>
            <p className="-mt-1 text-sm text-muted">{o.months.split(" ").slice(1).join(" ")}</p>
            {o.save && <p className="mt-2 text-xs font-bold text-[#0f8a3c]">{o.save}</p>}
            <p className="mt-1 text-xl font-bold">{o.price}</p>
            {o.old && <p className="text-sm text-muted line-through">{o.old}</p>}
            {o.rate && <p className="mt-1 text-xs text-muted">{o.rate}</p>}
            <p className="mt-2 text-xs text-muted">Până la {tier} anunțuri · TVA inclus</p>
            <button type="button" className="btn btn-primary mt-3 w-full !py-2.5" onClick={() => onPick(`${kind} · ${o.months} · până la ${tier} joburi · ${o.price}`)}>
              Alege
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function PricesClient({ mode }: { mode: PricesMode }) {
  const [plan, setPlan] = useState("");
  const [formKey, setFormKey] = useState(0);

  const pick = (p: string) => {
    setPlan(p);
    setFormKey((k) => k + 1);
    setTimeout(() => document.getElementById("pay")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  };

  const plans = [
    "Standard · 2 săptămâni · 1 490 lei",
    ...Object.entries(VIP).flatMap(([n, o]) => o.map((x) => `VIP · ${x.months} · până la ${n} joburi · ${x.price}`)),
    ...Object.entries(PREMIUM).flatMap(([n, o]) => o.map((x) => `Premium · ${x.months} · până la ${n} joburi · ${x.price}`)),
    "Ridicări VIP",
    "Acces la baza de CV-uri",
    "JobStories",
  ];

  const showVip = mode === "all" || mode === "vip";
  const showPremium = mode === "all" || mode === "brand";

  const cards = (
    <div className="mt-5 grid gap-4 lg:grid-cols-3">
      {(mode === "all" || mode === "cv") && (
        <div className="card p-5">
          <h3 className="text-lg font-bold">Standard Gratuit*</h3>
          <ul className="mt-3 space-y-2 text-[14.5px] text-[#34364a]">
            {FEATURES_STD.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <Link href="/ro/login" className="btn btn-ghost mt-4 w-full">
            Alege
          </Link>
        </div>
      )}
      {(mode === "all" || mode === "vip" || mode === "cv") && (
        <div className="card relative border-primary p-5 ring-2 ring-primary/20">
          <span className="absolute -top-3 left-5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-white">CEL MAI CUMPĂRAT PACHET</span>
          <h3 className="text-lg font-bold">VIP</h3>
          <p className="text-2xl font-extrabold">2390 MDL <span className="text-sm font-medium text-muted">/lună · TVA inclus</span></p>
          <ul className="mt-3 space-y-2 text-[14.5px] text-[#34364a]">
            {FEATURES_VIP.map((f) => (
              <li key={f}>✓ {f}</li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => pick("VIP · 1 lună · până la 10 joburi · 2 390 lei")}>
            Alege
          </button>
        </div>
      )}
      {(mode === "all" || mode === "brand" || mode === "cv") && (
        <div className="card p-5">
          <h3 className="text-lg font-bold">Premium</h3>
          <p className="text-2xl font-extrabold">2990 MDL <span className="text-sm font-medium text-muted">/lună · TVA inclus</span></p>
          <ul className="mt-3 space-y-2 text-[14.5px] text-[#34364a]">
            {FEATURES_PREMIUM.map((f) => (
              <li key={f}>✓ {f}</li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => pick("Premium · 1 lună · până la 10 joburi · 2 990 lei")}>
            Alege
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {mode !== "tiktok" && cards}
      {mode === "all" && (
        <section className="card mt-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="text-xl font-bold">Publicare anunț Standard</h2>
            <p className="text-muted">Primul anunț - gratuit. Fiecare următor - 4 MDL</p>
          </div>
          <Link href="/ro/login" className="btn btn-primary">
            Alege
          </Link>
        </section>
      )}
      {showVip && <Table title="VIP" data={VIP} kind="VIP" onPick={pick} />}
      {showPremium && <Table title="Premium" data={PREMIUM} kind="Premium" onPick={pick} />}
      {mode === "tiktok" && (
        <section className="card mt-5 p-5">
          <h2 className="text-xl font-bold">Adaugă JobStories</h2>
          <p className="mt-2 text-[#34364a]">Publică povestea companiei tale în secțiunea JobStories de pe prima pagină.</p>
        </section>
      )}
      <section className="card mt-5 p-5 lg:p-6">
        <h2 className="mb-3 text-xl font-bold">Modalități de plată</h2>
        <PriceForm key={formKey} plans={plans} initialPlan={mode === "tiktok" && !plan ? "JobStories" : mode === "cv" && !plan ? "Acces la baza de CV-uri" : plan} />
        <p className="mt-4 text-sm text-[#34364a]">
          Pentru a plăti în numerar prin terminal de plată, trebuie să <Link href="/ro/login" className="font-semibold text-primary">Intrați</Link> sau să vă <Link href="/ro/registration" className="font-semibold text-primary">Înregistrați</Link> pe site.
        </p>
      </section>
    </>
  );
}
