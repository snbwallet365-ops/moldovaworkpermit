import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import Crumbs from "@/components/Crumbs";
import { db } from "@/db";
import { cvs } from "@/db/schema";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "CV - Rabota.md" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isFinite(id)) notFound();
  const [cv] = await db.select().from(cvs).where(eq(cvs.id, id)).limit(1);
  if (!cv) notFound();
  return (
    <div className="container-x max-w-[820px] pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { href: "/ro/resumes", label: "Baza de CV" }, { label: cv.position }]} />
      <article className="card p-5 lg:p-7">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8eefc] text-2xl font-bold text-primary">{cv.name.charAt(0)}</span>
          <div>
            <h1 className="text-[24px] font-extrabold leading-tight">{cv.position}</h1>
            <p className="text-muted">{cv.name} · {cv.city}</p>
          </div>
        </div>
        {cv.salary && <p className="mt-4 font-bold text-[#0f8a3c]">{cv.salary}</p>}
        {cv.experience && <p className="mt-3"><b>Experiență:</b> {cv.experience}</p>}
        {cv.about && <p className="mt-3 whitespace-pre-line text-[#34364a]">{cv.about}</p>}
        <div className="mt-6 rounded-2xl bg-[#f3f6fd] p-4 text-sm">
          Datele de contact sunt disponibile în{" "}
          <Link href="/ro/prices/cv" className="font-semibold text-primary">
            Acces la baza de CV-uri
          </Link>
          .
        </div>
      </article>
    </div>
  );
}
