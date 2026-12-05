import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import { slugify } from "@/lib/data";
import { professionCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Anunțuri de angajare după profesii - Rabota.md" };

export default async function Page() {
  const profs = await professionCounts();
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "După profesii" }]} />
      <h1 className="mb-4 text-[26px] font-extrabold">După profesii</h1>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {profs.map((p) => (
          <Link key={p.name} href={`/ro/vacancies/category/${p.category}/${slugify(p.name)}`} className="card flex items-center justify-between gap-3 p-4 transition hover:shadow-md active:scale-[0.99]">
            <span className="font-semibold">{p.name}</span>
            <span className="rounded-full bg-[#eef1f7] px-2.5 py-0.5 text-sm font-semibold text-muted">{p.n}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
