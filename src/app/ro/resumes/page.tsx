import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import { listCvs } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Baza de CV - Rabota.md" };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const cvs = await listCvs({ q });
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Baza de CV" }]} />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[26px] font-extrabold">Baza de CV</h1>
        <Link href="/ro/prices/cv" className="btn btn-primary">
          Acces la baza de CV-uri
        </Link>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {cvs.map((c) => (
          <Link key={c.id} href={`/ro/resumes/${c.id}`} className="card flex items-center gap-3 p-4 transition hover:shadow-md">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e8eefc] text-lg font-bold text-primary">{c.name.charAt(0)}</span>
            <span className="min-w-0">
              <span className="block font-bold">{c.position}</span>
              <span className="block text-sm text-muted">{c.name} · {c.city}</span>
              {c.salary && <span className="block text-sm font-semibold text-[#0f8a3c]">{c.salary}</span>}
            </span>
          </Link>
        ))}
      </div>
      {cvs.length === 0 && <div className="card p-8 text-center font-semibold">Nu s-au găsit CV-uri</div>}
    </div>
  );
}
