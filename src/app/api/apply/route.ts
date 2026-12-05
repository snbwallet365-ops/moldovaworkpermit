import { db } from "@/db";
import { applications, jobs } from "@/db/schema";
import { EMAIL_RE, getSessionUser } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const jobId = Number(b.jobId);
  const user = await getSessionUser();
  const name = String(b.name ?? user?.name ?? "").trim();
  const phone = String(b.phone ?? "").trim();
  const email = String(b.email ?? user?.email ?? "").trim();
  const letter = String(b.letter ?? "").trim();
  const errors: Record<string, string> = {};
  if (!name || name.split(/\s+/).length < 2) errors.name = "Indică Nume și Prenume";
  if (phone && phone.replace(/\D/g, "").length < 8) errors.phone = "Verifica corectitudinea numarului de telefon";
  if (!EMAIL_RE.test(email)) errors.email = "E-mail incorect!";
  if (/[<>{}]/.test(letter)) errors.letter = "Scrisoarea de intenție conține caractere inadmisibile.";
  if (!Number.isFinite(jobId)) errors.job = "Alegeți jobul";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  const [job] = await db.select({ id: jobs.id }).from(jobs).where(eq(jobs.id, jobId)).limit(1);
  if (!job) return Response.json({ ok: false, errors: { job: "Alegeți jobul" } }, { status: 404 });

  await db.insert(applications).values({
    jobId,
    userId: user?.id ?? null,
    name,
    phone: phone || null,
    email,
    letter: letter || null,
  });
  return Response.json({ ok: true, registered: Boolean(user) });
}
