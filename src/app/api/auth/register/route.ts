import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession, EMAIL_RE, hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.name ?? "").trim();
  const email = String(b.email ?? "").trim().toLowerCase();
  const password = String(b.password ?? "");
  const role = b.role === "company" ? "company" : "candidate";
  const companyName = String(b.companyName ?? "").trim();
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Indică Nume și Prenume";
  if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect!";
  if (password.length < 6) errors.password = "Parola trebuie să conțină minim 6 caractere";
  if (role === "company" && !companyName) errors.companyName = "Indicați numele companiei";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  const [exists] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (exists) return Response.json({ ok: false, errors: { email: "Acest email este deja utilizat" } }, { status: 409 });

  const [u] = await db
    .insert(users)
    .values({ name, email, passwordHash: hashPassword(password), role, companyName: companyName || null })
    .returning({ id: users.id });
  await createSession(u.id);
  return Response.json({ ok: true });
}
