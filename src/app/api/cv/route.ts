import { db } from "@/db";
import { cvs, users } from "@/db/schema";
import { createSession, EMAIL_RE, getSessionUser, hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const user = await getSessionUser();
  const name = String(b.name ?? user?.name ?? "").trim();
  const email = String(b.email ?? user?.email ?? "").trim().toLowerCase();
  const phone = String(b.phone ?? "").trim();
  const position = String(b.position ?? "").trim();
  const city = String(b.city ?? "Chișinău").trim();
  const salary = String(b.salary ?? "").trim();
  const experience = String(b.experience ?? "").trim();
  const about = String(b.about ?? "").trim();
  const password = String(b.password ?? "");
  const errors: Record<string, string> = {};
  if (!name || name.split(/\s+/).length < 2) errors.name = "Indică Nume și Prenume";
  if (!position) errors.position = "Indicați funcția";
  if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect!";
  if (phone && phone.replace(/\D/g, "").length < 8) errors.phone = "Verifica corectitudinea numarului de telefon";
  if (!user && password.length < 6) errors.password = "Parola trebuie să conțină minim 6 caractere";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  let userId = user?.id ?? null;
  if (!user) {
    const [exists] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (exists) return Response.json({ ok: false, errors: { email: "Acest email este deja utilizat" } }, { status: 409 });
    const [u] = await db.insert(users).values({ name, email, passwordHash: hashPassword(password), role: "candidate" }).returning({ id: users.id });
    userId = u.id;
    await createSession(u.id);
  }
  const [cv] = await db
    .insert(cvs)
    .values({ userId, name, email, phone: phone || null, position, city, salary: salary || null, experience, about })
    .returning({ id: cvs.id });
  return Response.json({ ok: true, id: cv.id });
}
