import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import SubscribeForm from "@/components/SubscribeForm";
import { ALL_CATEGORIES } from "@/lib/data";
import { categoryCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Anunțuri după rubrici. Cautarea locurilor de munca după domeniile de activitate." };

export default async function Vacancies() {
  const counts = await categoryCounts();
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Vezi domeniile" }]} />
      <h1 className="mb-4 text-[26px] font-extrabold">Anunțuri după rubrici</h1>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/ro/vacancies/category/${c.slug}`} className="card flex items-center justify-between gap-3 p-4 transition hover:shadow-md active:scale-[0.99]">
            <span className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full" style={{ background: c.color, boxShadow: "0 0 0 3px " + c.color }} />
              <span className="font-semibold">{c.name}</span>
            </span>
            <span className="rounded-full bg-[#eef1f7] px-2.5 py-0.5 text-sm font-semibold text-muted">{counts[c.slug] ?? 0}</span>
          </Link>
        ))}
      </div>
      <div className="mt-8">
        <SubscribeForm />
      </div>
    </div>
  );
}
