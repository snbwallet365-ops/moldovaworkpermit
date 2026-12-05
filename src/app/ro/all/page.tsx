import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import JobList, { FilterBar, Pagination } from "@/components/JobList";
import { listJobs } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Joburi curente - Rabota.md" };

type SP = { page?: string; fresh?: string; salary?: string };

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const { rows, total } = await listJobs({ salary: Boolean(sp.salary), fresh: Boolean(sp.fresh), page, pageSize: 20 });
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Joburi curente" }]} />
      <h1 className="mb-3 text-[24px] font-extrabold lg:text-[30px]">Joburi curente / {total} Joburi</h1>
      <FilterBar base="/ro/all" params={{ fresh: sp.fresh, salary: sp.salary }} />
      <JobList rows={rows} />
      <Pagination total={total} page={page} pageSize={20} base="/ro/all" params={{ fresh: sp.fresh, salary: sp.salary }} />
    </div>
  );
}
