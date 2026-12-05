import Link from "next/link";
import { CompanyLogo } from "@/components/JobCard";
import { listCompanies } from "@/lib/queries";

export default async function CompaniesDirectory({ q }: { q?: string }) {
  const rows = await listCompanies({ q });
  const letters = Array.from(new Set(rows.map((r) => r.name.trim().charAt(0).toUpperCase()))).sort();
  return (
    <>
      {!q && (
        <div className="no-scrollbar -mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4">
          {letters.map((l) => (
            <a key={l} href={`#l-${l}`} className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white px-2 text-sm font-semibold">
              {l}
            </a>
          ))}
        </div>
      )}
      {rows.length === 0 && <div className="card p-8 text-center font-semibold">Nu s-au găsit companii</div>}
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((c, i) => {
          const first = c.name.trim().charAt(0).toUpperCase();
          const isFirst = i === 0 || rows[i - 1].name.trim().charAt(0).toUpperCase() !== first;
          return (
            <Link key={c.slug} id={isFirst ? `l-${first}` : undefined} href={`/ro/companies/${c.slug}`} className="card flex scroll-mt-40 gap-3 p-4 transition hover:shadow-md">
              <CompanyLogo name={c.name} logo={c.logo} size={56} />
              <div className="min-w-0">
                <p className="font-bold">{c.name}</p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-muted line-clamp-3">{c.description}</p>
                {c.jobs > 0 && <p className="mt-1 text-[13px] font-semibold text-primary">{c.jobs} Joburi</p>}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
