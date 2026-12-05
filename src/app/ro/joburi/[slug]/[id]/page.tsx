import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import JobActions from "@/components/JobActions";
import { CompanyLogo } from "@/components/JobCard";
import JobList from "@/components/JobList";
import { categoryBySlug } from "@/lib/data";
import { getJob, listJobs, timeAgo } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const job = await getJob(Number((await params).id));
  return { title: job ? `${job.title} - ${job.companyName} - Rabota.md` : "Rabota.md" };
}

export default async function Page({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { id } = await params;
  const jobId = Number(id);
  if (!Number.isFinite(jobId)) notFound();
  const job = await getJob(jobId);
  if (!job) notFound();
  const cat = categoryBySlug(job.categorySlug);
  const similar = await listJobs({ category: job.categorySlug, pageSize: 5 });
  const others = { ...similar, rows: similar.rows.filter((r) => r.id !== job.id).slice(0, 4) };

  return (
    <div className="container-x pt-4">
      <Crumbs
        items={[
          { href: "/ro", label: "Principala" },
          { href: "/ro/vacancies", label: "Vezi domeniile" },
          ...(cat ? [{ href: `/ro/vacancies/category/${cat.slug}`, label: cat.name }] : []),
          { label: job.title },
        ]}
      />
      <article className="card p-5 lg:p-7">
        <div className="flex gap-4">
          <Link href={`/ro/companies/${job.companySlug}`}>
            <CompanyLogo name={job.companyName} logo={job.logo} size={72} />
          </Link>
          <div className="min-w-0">
            <h1 className="text-[22px] font-extrabold leading-tight lg:text-[28px]">{job.title}</h1>
            <Link href={`/ro/companies/${job.companySlug}`} className="mt-1 block font-semibold text-primary">
              {job.companyName}
            </Link>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {job.salary && <span className="rounded-full bg-[#e3f5e1] px-3 py-1.5 font-bold text-[#0f6b2e]">{job.salary}</span>}
          <span className="rounded-full bg-[#eef1f7] px-3 py-1.5 font-medium">📍 {job.city}</span>
          <span className="rounded-full bg-[#eef1f7] px-3 py-1.5 font-medium">{job.employment}</span>
          <span className="rounded-full bg-[#eef1f7] px-3 py-1.5 font-medium text-muted">{timeAgo(job.createdAt)}</span>
        </div>
        <div className="mt-5">
          <JobActions id={job.id} title={job.title} />
        </div>
        <div className="mt-6 whitespace-pre-line text-[15.5px] leading-relaxed text-[#262838]">{job.description}</div>
        <div className="mt-6 border-t border-line pt-5">
          <JobActions id={job.id} title={job.title} />
        </div>
      </article>
      {others.rows.length > 0 && (
        <>
          <h2 className="mb-3 mt-8 text-xl font-bold">Anunțuri similare</h2>
          <JobList rows={others.rows} />
        </>
      )}
    </div>
  );
}
