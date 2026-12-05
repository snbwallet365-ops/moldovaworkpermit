import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import JobList, { FilterBar, Pagination } from "@/components/JobList";
import { categoryBySlug, slugify } from "@/lib/data";
import { listJobs, professionCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

type P = { slug: string; prof?: string[] };
type SP = { page?: string; fresh?: string; salary?: string };

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  return { title: cat ? `Oferte de munca: ${cat.name}` : "Rabota.md" };
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<P>; searchParams: Promise<SP> }) {
  const { slug, prof } = await params;
  const sp = await searchParams;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();

  const profs = await professionCounts(slug);
  const activeProf = prof?.[0] ? profs.find((p) => slugify(p.name) === prof[0]) : undefined;
  if (prof?.[0] && !activeProf) notFound();

  const page = Number(sp.page) || 1;
  const { rows, total } = await listJobs({
    category: slug,
    profession: activeProf?.name,
    salary: Boolean(sp.salary),
    fresh: Boolean(sp.fresh),
    page,
    pageSize: 20,
  });
  const all = profs.reduce((a, b) => a + b.n, 0);
  const base = `/ro/vacancies/category/${slug}${activeProf ? "/" + slugify(activeProf.name) : ""}`;

  return (
    <div className="container-x pt-4">
      <Crumbs
        items={[
          { href: "/ro", label: "Principala" },
          { href: "/ro/vacancies", label: "Vezi domeniile" },
          activeProf ? { href: `/ro/vacancies/category/${slug}`, label: cat.name } : { label: cat.name },
          ...(activeProf ? [{ label: activeProf.name }] : []),
        ]}
      />
      <h1 className="mb-3 text-[24px] font-extrabold leading-tight lg:text-[30px]">
        {activeProf ? activeProf.name : cat.name} / {total} Joburi
      </h1>

      {profs.length > 1 && (
        <div className="no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4">
          <Link href={`/ro/vacancies/category/${slug}`} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${!activeProf ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
            Toate <span className="opacity-60">{all}</span>
          </Link>
          {profs.map((p) => (
            <Link
              key={p.name}
              href={`/ro/vacancies/category/${slug}/${slugify(p.name)}`}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${activeProf?.name === p.name ? "border-ink bg-ink text-white" : "border-line bg-white"}`}
            >
              {p.name} <span className="opacity-60">{p.n}</span>
            </Link>
          ))}
        </div>
      )}

      <FilterBar base={base} params={{ fresh: sp.fresh, salary: sp.salary }} />
      <JobList rows={rows} />
      <Pagination total={total} page={page} pageSize={20} base={base} params={{ fresh: sp.fresh, salary: sp.salary }} />
    </div>
  );
}
