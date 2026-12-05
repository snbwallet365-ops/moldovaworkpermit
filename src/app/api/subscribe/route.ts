import { db } from "@/db";
import { subscriptions } from "@/db/schema";
import { EMAIL_RE } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = String(b.email ?? "").trim().toLowerCase();
  const name = String(b.name ?? "").trim();
  const position = String(b.position ?? "").trim();
  const city = String(b.city ?? "Chișinău").trim();
  const update = Boolean(b.update);
  const errors: Record<string, string> = {};
  if (!position) errors.position = "Indicați funcția";
  if (!name) errors.name = "Indicați prenumele";
  if (!email) errors.email = "Indicați e-mail-ul dvs.";
  else if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  const [existing] = await db.select().from(subscriptions).where(eq(subscriptions.email, email)).limit(1);
  if (existing && !update) {
    return Response.json({ ok: false, errors: { email: "Acest email este deja utilizat" }, exists: true }, { status: 409 });
  }
  if (existing) {
    await db.update(subscriptions).set({ name, position, city }).where(eq(subscriptions.email, email));
    return Response.json({ ok: true, mode: "updated" });
  }
  await db.insert(subscriptions).values({ email, name, position, city });
  return Response.json({ ok: true, mode: "created" });
}

export async function GET(req: Request) {
  const email = new URL(req.url).searchParams.get("email")?.trim().toLowerCase() ?? "";
  if (!EMAIL_RE.test(email)) return Response.json({ exists: false });
  const [existing] = await db.select({ id: subscriptions.id }).from(subscriptions).where(eq(subscriptions.email, email)).limit(1);
  return Response.json({ exists: Boolean(existing) });
}
