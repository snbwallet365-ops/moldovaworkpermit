import { db } from "@/db";
import { companies, cvs, jobs } from "@/db/schema";
import { and, count, desc, eq, gte, ilike, isNotNull, or, sql, type SQL } from "drizzle-orm";
import { ensureSeed } from "@/lib/seed";

export type JobFilters = {
  category?: string;
  profession?: string;
  city?: string;
  q?: string;
  salary?: boolean;
  fresh?: boolean;
  company?: string;
  page?: number;
  pageSize?: number;
};

export type JobRow = {
  id: number;
  slug: string;
  title: string;
  companySlug: string;
  companyName: string;
  categorySlug: string;
  profession: string;
  city: string;
  salary: string | null;
  employment: string;
  vip: boolean;
  createdAt: Date;
  logo: string | null;
};

function where(f: JobFilters): SQL | undefined {
  const c: (SQL | undefined)[] = [];
  if (f.category) c.push(eq(jobs.categorySlug, f.category));
  if (f.profession) c.push(eq(jobs.profession, f.profession));
  if (f.city) c.push(eq(jobs.city, f.city));
  if (f.company) c.push(eq(jobs.companySlug, f.company));
  if (f.salary) c.push(isNotNull(jobs.salary));
  if (f.fresh) c.push(gte(jobs.createdAt, new Date(Date.now() - 48 * 3600_000)));
  if (f.q) {
    const like = `%${f.q.replace(/[%_]/g, "")}%`;
    c.push(or(ilike(jobs.title, like), ilike(jobs.companyName, like), ilike(jobs.profession, like)));
  }
  return c.length ? and(...c) : undefined;
}

export async function listJobs(f: JobFilters): Promise<{ rows: JobRow[]; total: number }> {
  await ensureSeed();
  const pageSize = f.pageSize ?? 20;
  const page = Math.max(1, f.page ?? 1);
  const w = where(f);
  const [{ value }] = await db.select({ value: count() }).from(jobs).where(w);
  const rows = await db
    .select({
      id: jobs.id,
      slug: jobs.slug,
      title: jobs.title,
      companySlug: jobs.companySlug,
      companyName: jobs.companyName,
      categorySlug: jobs.categorySlug,
      profession: jobs.profession,
      city: jobs.city,
      salary: jobs.salary,
      employment: jobs.employment,
      vip: jobs.vip,
      createdAt: jobs.createdAt,
      logo: companies.logo,
    })
    .from(jobs)
    .leftJoin(companies, eq(companies.slug, jobs.companySlug))
    .where(w)
    .orderBy(desc(jobs.vip), desc(jobs.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);
  return { rows, total: value };
}

export async function categoryCounts(): Promise<Record<string, number>> {
  await ensureSeed();
  const r = await db.select({ k: jobs.categorySlug, n: count() }).from(jobs).groupBy(jobs.categorySlug);
  return Object.fromEntries(r.map((x) => [x.k, x.n]));
}

export async function cityCounts(): Promise<Record<string, number>> {
  await ensureSeed();
  const r = await db.select({ k: jobs.city, n: count() }).from(jobs).groupBy(jobs.city);
  return Object.fromEntries(r.map((x) => [x.k, x.n]));
}

export async function professionCounts(category?: string): Promise<{ name: string; n: number; category: string }[]> {
  await ensureSeed();
  const q = db
    .select({ name: jobs.profession, n: count(), category: sql<string>`min(${jobs.categorySlug})` })
    .from(jobs)
    .where(category ? eq(jobs.categorySlug, category) : undefined)
    .groupBy(jobs.profession)
    .orderBy(desc(count()), jobs.profession);
  return q;
}

export async function totalJobs(): Promise<number> {
  await ensureSeed();
  const [{ value }] = await db.select({ value: count() }).from(jobs);
  return value;
}

export async function getJob(id: number) {
  await ensureSeed();
  const [row] = await db
    .select({
      id: jobs.id,
      slug: jobs.slug,
      title: jobs.title,
      companySlug: jobs.companySlug,
      companyName: jobs.companyName,
      categorySlug: jobs.categorySlug,
      profession: jobs.profession,
      city: jobs.city,
      salary: jobs.salary,
      employment: jobs.employment,
      description: jobs.description,
      vip: jobs.vip,
      createdAt: jobs.createdAt,
      logo: companies.logo,
    })
    .from(jobs)
    .leftJoin(companies, eq(companies.slug, jobs.companySlug))
    .where(eq(jobs.id, id))
    .limit(1);
  return row;
}

export async function listCompanies(opts: { q?: string; letter?: string } = {}) {
  await ensureSeed();
  const c: (SQL | undefined)[] = [];
  if (opts.q) c.push(ilike(companies.name, `%${opts.q.replace(/[%_]/g, "")}%`));
  const rows = await db
    .select()
    .from(companies)
    .where(c.length ? and(...c) : undefined)
    .orderBy(companies.name);
  const counts = await db.select({ k: jobs.companySlug, n: count() }).from(jobs).groupBy(jobs.companySlug);
  const map = Object.fromEntries(counts.map((x) => [x.k, x.n]));
  return rows.map((r) => ({ ...r, jobs: map[r.slug] ?? 0 }));
}

export async function getCompany(slug: string) {
  await ensureSeed();
  const [row] = await db.select().from(companies).where(eq(companies.slug, slug)).limit(1);
  return row;
}

export async function listCvs(opts: { q?: string; city?: string }) {
  await ensureSeed();
  const c: (SQL | undefined)[] = [];
  if (opts.q) c.push(ilike(cvs.position, `%${opts.q.replace(/[%_]/g, "")}%`));
  if (opts.city) c.push(eq(cvs.city, opts.city));
  return db
    .select()
    .from(cvs)
    .where(c.length ? and(...c) : undefined)
    .orderBy(desc(cvs.createdAt))
    .limit(60);
}

export function timeAgo(d: Date): string {
  const diff = Date.now() - d.getTime();
  const h = Math.floor(diff / 3600_000);
  if (h < 1) return "Acum câteva minute";
  if (h < 24) return "Azi";
  if (h < 48) return "Ieri";
  return d.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" });
}
