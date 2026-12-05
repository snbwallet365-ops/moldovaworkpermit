import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import { CompanyLogo } from "@/components/JobCard";
import JobList, { Pagination } from "@/components/JobList";
import { getCompany, listJobs } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getCompany((await params).slug);
  return { title: c ? `${c.name} - Rabota.md` : "Rabota.md" };
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> }) {
  const { slug } = await params;
  const { page: pg } = await searchParams;
  const company = await getCompany(slug);
  if (!company) notFound();
  const page = Number(pg) || 1;
  const { rows, total } = await listJobs({ company: slug, page, pageSize: 20 });
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { href: "/ro/vacancies/companies", label: "Companii" }, { label: company.name }]} />
      <div className="card flex gap-4 p-5">
        <CompanyLogo name={company.name} logo={company.logo} size={84} />
        <div className="min-w-0">
          <h1 className="text-[24px] font-extrabold leading-tight">{company.name}</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#34364a]">{company.description}</p>
        </div>
      </div>
      <h2 className="mb-3 mt-6 text-xl font-bold">
        Anunțuri / {total} Joburi
      </h2>
      <JobList rows={rows} />
      <Pagination total={total} page={page} pageSize={20} base={`/ro/companies/${slug}`} params={{}} />
    </div>
  );
}
