import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import JobList, { FilterBar, Pagination } from "@/components/JobList";
import { cityBySlug, slugify } from "@/lib/data";
import { listJobs, professionCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";

type SP = { page?: string; fresh?: string; salary?: string };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const city = cityBySlug(slug);
  return { title: city ? `Lucru în ${city} - Rabota.md` : "Rabota.md" };
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<SP> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const city = cityBySlug(slug);
  let title: string;
  let filters: { city?: string; profession?: string };
  if (city) {
    title = `Lucru în ${city}`;
    filters = { city };
  } else {
    const profs = await professionCounts();
    const p = profs.find((x) => slugify(x.name) === slug);
    if (!p) notFound();
    title = p.name;
    filters = { profession: p.name };
  }
  const { rows, total } = await listJobs({ ...filters, salary: Boolean(sp.salary), fresh: Boolean(sp.fresh), page, pageSize: 20 });
  const base = `/ro/jobs/${slug}`;
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { href: city ? "/ro/vacancies/cities" : "/ro/jobs", label: city ? "Orașe" : "După profesii" }, { label: title }]} />
      <h1 className="mb-3 text-[24px] font-extrabold leading-tight lg:text-[30px]">
        {title} / {total} Joburi
      </h1>
      <FilterBar base={base} params={{ fresh: sp.fresh, salary: sp.salary }} />
      <JobList rows={rows} />
      <Pagination total={total} page={page} pageSize={20} base={base} params={{ fresh: sp.fresh, salary: sp.salary }} />
    </div>
  );
}
