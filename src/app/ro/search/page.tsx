import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import CompaniesDirectory from "@/components/CompaniesDirectory";
import JobList, { FilterBar, Pagination } from "@/components/JobList";
import { listCvs, listJobs } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Caută job - Rabota.md" };

type SP = { type?: string; q?: string; city?: string; page?: string; fresh?: string; salary?: string };

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const type = sp.type === "cv" || sp.type === "companies" ? sp.type : "jobs";
  const q = sp.q?.trim() || undefined;
  const cityRaw = sp.city;
  const regional = ["Nordul Moldovei", "Centrul Moldovei", "Sudul Moldovei", "Toată Moldova"];
  const city = cityRaw && !regional.includes(cityRaw) ? cityRaw : undefined;
  const page = Number(sp.page) || 1;

  if (type === "companies") {
    return (
      <div className="container-x pt-4">
        <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Companii" }]} />
        <h1 className="mb-4 text-[24px] font-extrabold">Companii{q ? `: ${q}` : ""}</h1>
        <CompaniesDirectory q={q} />
      </div>
    );
  }
  if (type === "cv") {
    const cvs = await listCvs({ q, city });
    return (
      <div className="container-x pt-4">
        <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Baza de CV" }]} />
        <h1 className="mb-4 text-[24px] font-extrabold">CV-uri{q ? `: ${q}` : ""} / {cvs.length}</h1>
        <div className="grid gap-3 md:grid-cols-2">
          {cvs.map((c) => (
            <Link key={c.id} href={`/ro/resumes/${c.id}`} className="card p-4 transition hover:shadow-md">
              <p className="font-bold">{c.position}</p>
              <p className="text-sm text-muted">{c.name} · {c.city}</p>
              {c.salary && <p className="mt-1 font-semibold text-[#0f8a3c]">{c.salary}</p>}
            </Link>
          ))}
        </div>
        {cvs.length === 0 && <div className="card p-8 text-center font-semibold">Nu s-au găsit CV-uri</div>}
      </div>
    );
  }

  const { rows, total } = await listJobs({ q, city, salary: Boolean(sp.salary), fresh: Boolean(sp.fresh), page, pageSize: 20 });
  const params = { type: "jobs", q, city: cityRaw && cityRaw !== "Toată Moldova" ? cityRaw : undefined, fresh: sp.fresh, salary: sp.salary };
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Caută job" }]} />
      <h1 className="mb-3 text-[24px] font-extrabold leading-tight">
        {q ? q : "Joburi"} {cityRaw && cityRaw !== "Toată Moldova" ? `· ${cityRaw}` : ""} / {total} Joburi
      </h1>
      <FilterBar base="/ro/search" params={params} />
      <JobList rows={rows} />
      <Pagination total={total} page={page} pageSize={20} base="/ro/search" params={params} />
    </div>
  );
}
