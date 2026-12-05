import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { applications, cvs, jobs } from "@/db/schema";
import LogoutButton from "@/components/LogoutButton";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Profil - Rabota.md" };

export default async function Page() {
  const user = await getSessionUser();
  if (!user) redirect("/ro/login");
  const myCvs = await db.select().from(cvs).where(eq(cvs.userId, user.id)).orderBy(desc(cvs.createdAt));
  const apps = await db.select().from(applications).where(eq(applications.userId, user.id)).orderBy(desc(applications.createdAt)).limit(30);
  const jobIds = apps.map((a) => a.jobId);
  const appJobs = jobIds.length ? await db.select({ id: jobs.id, title: jobs.title, slug: jobs.slug, company: jobs.companyName }).from(jobs).where(inArray(jobs.id, jobIds)) : [];
  const myJobs = await db.select({ id: jobs.id, title: jobs.title, slug: jobs.slug }).from(jobs).where(eq(jobs.ownerId, user.id)).orderBy(desc(jobs.createdAt));

  return (
    <div className="container-x max-w-[860px] pt-6">
      <div className="card flex items-center justify-between gap-3 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e8eefc] text-xl font-bold text-primary">{user.name.charAt(0).toUpperCase()}</span>
          <div>
            <h1 className="text-xl font-extrabold">{user.name}</h1>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link href="/ro/registration/cv" className="btn btn-ghost">
          Creează CV
        </Link>
        <Link href="/ro/registration/vacancy" className="btn btn-primary">
          Adaugă anunț
        </Link>
      </div>

      <section className="mt-6">
        <h2 className="mb-2 text-lg font-bold">CV-urile mele</h2>
        {myCvs.length === 0 ? (
          <p className="card p-4 text-muted">Nu ai niciun CV încă.</p>
        ) : (
          <div className="space-y-2">
            {myCvs.map((c) => (
              <Link key={c.id} href={`/ro/resumes/${c.id}`} className="card block p-4 hover:shadow-md">
                <b>{c.position}</b>
                <span className="block text-sm text-muted">{c.city}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-lg font-bold">Joburile la care am aplicat</h2>
        {apps.length === 0 ? (
          <p className="card p-4 text-muted">Nu ai aplicat încă la niciun job.</p>
        ) : (
          <div className="space-y-2">
            {apps.map((a) => {
              const j = appJobs.find((x) => x.id === a.jobId);
              return (
                <Link key={a.id} href={j ? `/ro/joburi/${j.slug}/${j.id}` : "/ro/all"} className="card block p-4 hover:shadow-md">
                  <b>{j?.title ?? "Job"}</b>
                  <span className="block text-sm text-muted">{j?.company}</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {myJobs.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 text-lg font-bold">Anunțurile mele</h2>
          <div className="space-y-2">
            {myJobs.map((j) => (
              <Link key={j.id} href={`/ro/joburi/${j.slug}/${j.id}`} className="card block p-4 font-semibold hover:shadow-md">
                {j.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
