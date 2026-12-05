import Link from "next/link";
import JobCard, { type CardJob } from "@/components/JobCard";
import { timeAgo, type JobRow } from "@/lib/queries";

export function toCard(r: JobRow): CardJob {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    companySlug: r.companySlug,
    companyName: r.companyName,
    city: r.city,
    salary: r.salary,
    employment: r.employment,
    vip: r.vip,
    logo: r.logo,
    when: timeAgo(r.createdAt),
  };
}

export function Pagination({ total, page, pageSize, base, params }: { total: number; page: number; pageSize: number; base: string; params: Record<string, string | undefined> }) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;
  const href = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
    if (p > 1) sp.set("page", String(p));
    const s = sp.toString();
    return s ? `${base}?${s}` : base;
  };
  const nums: number[] = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(pages, page + 2); i++) nums.push(i);
  return (
    <nav className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Pagini">
      {page > 1 && (
        <Link href={href(page - 1)} className="btn btn-ghost !px-4 !py-2.5">
          ‹
        </Link>
      )}
      {nums.map((n) => (
        <Link key={n} href={href(n)} className={`btn !px-4 !py-2.5 ${n === page ? "btn-primary" : "btn-ghost"}`}>
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className="btn btn-ghost !px-4 !py-2.5">
          ›
        </Link>
      )}
    </nav>
  );
}

export default function JobList({ rows }: { rows: JobRow[] }) {
  if (!rows.length) {
    return (
      <div className="card p-8 text-center">
        <p className="text-lg font-bold">Nu s-au găsit anunțuri</p>
        <p className="mt-1 text-muted">Încearcă o nouă căutare.</p>
        <Link href="/ro/vacancies" className="btn btn-primary mt-4">
          Vezi domeniile
        </Link>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <JobCard key={r.id} job={toCard(r)} />
      ))}
    </div>
  );
}

export function FilterBar({ base, params, cities }: { base: string; params: Record<string, string | undefined>; cities?: string[] }) {
  const mk = (over: Record<string, string | undefined>) => {
    const sp = new URLSearchParams();
    const merged = { ...params, ...over, page: undefined };
    for (const [k, v] of Object.entries(merged)) if (v) sp.set(k, v);
    const s = sp.toString();
    return s ? `${base}?${s}` : base;
  };
  void cities;
  const chip = (active: boolean) => `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${active ? "border-primary bg-primary text-white" : "border-line bg-white text-ink"}`;
  return (
    <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
      <Link href={mk({ fresh: undefined, salary: undefined })} className={chip(!params.fresh && !params.salary)}>
        Toate
      </Link>
      <Link href={mk({ fresh: params.fresh ? undefined : "1" })} className={chip(Boolean(params.fresh))}>
        Joburi noi
      </Link>
      <Link href={mk({ salary: params.salary ? undefined : "1" })} className={chip(Boolean(params.salary))}>
        Cu salariu indicat
      </Link>
    </div>
  );
}
