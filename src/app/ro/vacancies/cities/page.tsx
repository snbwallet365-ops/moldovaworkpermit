import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import { CITIES, slugify } from "@/lib/data";
import { cityCounts } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Anunțuri de angajare după orașele Moldovei. Cautați locuri de munca în orasul dvs." };

export default async function Page() {
  const counts = await cityCounts();
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Orașe" }]} />
      <h1 className="mb-4 text-[26px] font-extrabold">Orașe</h1>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {CITIES.map((c) => (
          <Link key={c} href={`/ro/jobs/${slugify(c)}`} className="card flex items-center justify-between p-4 transition hover:shadow-md active:scale-[0.99]">
            <span className="font-semibold">📍 {c}</span>
            <span className="rounded-full bg-[#eef1f7] px-2.5 py-0.5 text-sm font-semibold text-muted">{counts[c] ?? 0}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
