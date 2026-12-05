import { db } from "@/db";
import { companies, jobs, users } from "@/db/schema";
import { buildDescription } from "@/lib/seed";
import { createSession, EMAIL_RE, getSessionUser, hashPassword } from "@/lib/auth";
import { categoryBySlug, slugify } from "@/lib/data";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const user = await getSessionUser();
  const title = String(b.title ?? "").trim();
  const category = String(b.category ?? "").trim();
  const city = String(b.city ?? "Chișinău").trim();
  const salary = String(b.salary ?? "").trim();
  const employment = String(b.employment ?? "Normă întreagă").trim();
  const description = String(b.description ?? "").trim();
  const companyName = String(b.companyName ?? user?.companyName ?? "").trim();
  const email = String(b.email ?? user?.email ?? "").trim().toLowerCase();
  const password = String(b.password ?? "");
  const errors: Record<string, string> = {};
  if (!title) errors.title = "Indicați funcția";
  if (!categoryBySlug(category)) errors.category = "Alegeți rubrica";
  if (!companyName) errors.companyName = "Indicați numele companiei";
  if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect!";
  if (!user && password.length < 6) errors.password = "Parola trebuie să conțină minim 6 caractere";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  let ownerId = user?.id ?? null;
  if (!user) {
    const [exists] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (exists) return Response.json({ ok: false, errors: { email: "Acest email este deja utilizat" } }, { status: 409 });
    const [u] = await db
      .insert(users)
      .values({ name: companyName, email, passwordHash: hashPassword(password), role: "company", companyName })
      .returning({ id: users.id });
    ownerId = u.id;
    await createSession(u.id);
  }

  let companySlug = slugify(companyName) || "companie";
  const [c] = await db.select().from(companies).where(eq(companies.slug, companySlug)).limit(1);
  if (!c) await db.insert(companies).values({ slug: companySlug, name: companyName, logo: null, description: "Angajăm:" });
  else if (c.name !== companyName) companySlug = `${companySlug}-${ownerId}`;
  if (companySlug !== slugify(companyName)) {
    await db.insert(companies).values({ slug: companySlug, name: companyName, logo: null, description: "Angajăm:" }).onConflictDoNothing();
  }

  const [job] = await db
    .insert(jobs)
    .values({
      slug: slugify(title).slice(0, 80) || "job",
      title,
      companySlug,
      companyName,
      categorySlug: category,
      profession: title,
      city,
      salary: salary || null,
      employment,
      description: description || buildDescription(title, companyName),
      ownerId,
    })
    .returning({ id: jobs.id, slug: jobs.slug });
  return Response.json({ ok: true, url: `/ro/joburi/${job.slug}/${job.id}` });
}
