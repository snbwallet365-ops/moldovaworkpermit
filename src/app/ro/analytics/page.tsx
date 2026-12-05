import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";

export const metadata: Metadata = { title: "Statistica site-ului - Rabota.md" };

const BLOCKS = [
  { t: "Creșterea permanentă a vizualizărilor", d: "Numărul total de accesări pe platformele noastre: Rabota.md, Lucru.md, JobJob, precum și al aplicațiilor mobile Android și iOS." },
  { t: "Sursele de trafic", d: "" },
  { t: "Distribuția geografică a utilizatorilor", d: "" },
  { t: "Demografia utilizatorilor", d: "" },
];

export default function Page() {
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Statistica site-ului" }]} />
      <section className="rounded-3xl bg-gradient-to-br from-[#1d6cf2] to-[#1244a3] p-6 text-white lg:p-10">
        <h1 className="text-[28px] font-extrabold leading-tight lg:text-[40px]">Peste 1,3 MILIOANE de accesări lunar!</h1>
        <p className="mt-3 text-lg font-semibold">Noul nostru record</p>
        <p className="mt-1 text-white/85">
          conform{" "}
          <a href="https://www.similarweb.com/ru/website/rabota.md/#overview" target="_blank" rel="noopener noreferrer" className="underline">
            Similarweb
          </a>
        </p>
      </section>
      <h2 className="mb-3 mt-8 text-2xl font-bold">Statistica și auditoriul site-ului</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {BLOCKS.map((b) => (
          <div key={b.t} className="card p-5">
            <h3 className="text-lg font-bold">{b.t}</h3>
            {b.d && <p className="mt-2 text-[#34364a]">{b.d}</p>}
            <a href="https://www.similarweb.com/ru/website/rabota.md/#overview" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-primary">
              Similarweb →
            </a>
          </div>
        ))}
      </div>
      <section className="card mt-6 flex items-center gap-4 p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e8eefc] text-2xl font-bold text-primary">V</div>
        <div>
          <h2 className="text-lg font-bold">Contactați-l pe Vladimir</h2>
          <p className="text-sm text-muted">Managerul tău personal Vladimir</p>
          <Link href="/ro/prices" className="font-semibold text-primary">
            Prețuri și servicii
          </Link>
        </div>
      </section>
    </div>
  );
}
