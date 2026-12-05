import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import CompaniesDirectory from "@/components/CompaniesDirectory";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catalog companii - Rabota.md - Rabota.md" };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Companii" }]} />
      <h1 className="mb-4 text-[26px] font-extrabold">Companii</h1>
      <CompaniesDirectory q={q} />
    </div>
  );
}
