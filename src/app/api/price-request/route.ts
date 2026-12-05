import { db } from "@/db";
import { priceRequests } from "@/db/schema";
import { EMAIL_RE } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const plan = String(b.plan ?? "").trim();
  const company = String(b.company ?? "").trim();
  const phone = String(b.phone ?? "").trim();
  const contact = String(b.contact ?? "").trim();
  const email = String(b.email ?? "").trim();
  const errors: Record<string, string> = {};
  if (!plan) errors.plan = "Alege tariful";
  if (!company) errors.company = "Indicați numele companiei";
  if (phone.replace(/\D/g, "").length < 8) errors.phone = "Verifica corectitudinea numarului de telefon";
  if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect!";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });
  await db.insert(priceRequests).values({ plan, company, phone, contact: contact || null, email });
  return Response.json({ ok: true });
}
