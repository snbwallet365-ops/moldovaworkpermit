"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useApp } from "@/components/AppProvider";
import { ALL_CATEGORIES, CITIES } from "@/lib/data";

function Field({ error, children }: { error?: string; children: ReactNode }) {
  return (
    <div>
      {children}
      {error && <p className="err-text">{error}</p>}
    </div>
  );
}

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return data as { ok?: boolean; errors?: Record<string, string>; error?: string; url?: string; id?: number };
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const d = await post("/api/auth/login", { email, password });
        setBusy(false);
        if (d.ok) {
          router.push("/ro/profile");
          router.refresh();
        } else setError(d.error || "E-mail sau parolă incorectă");
      }}
    >
      <input className="field" type="email" inputMode="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      <input className="field" type="password" placeholder="Parola" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      {error && <p className="err-text">{error}</p>}
      <button className="btn btn-primary w-full" disabled={busy}>
        Intră în cont
      </button>
      <p className="text-center text-sm text-muted">
        Nu ai cont?{" "}
        <Link href="/ro/registration" className="font-semibold text-primary">
          Cont nou
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [role, setRole] = useState<"candidate" | "company">("candidate");
  const [f, setF] = useState({ name: "", email: "", password: "", companyName: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErrors({});
        const d = await post("/api/auth/register", { ...f, role });
        setBusy(false);
        if (d.ok) {
          router.push("/ro/profile");
          router.refresh();
        } else setErrors(d.errors ?? {});
      }}
    >
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#eef1f7] p-1 text-sm font-semibold">
        <button type="button" onClick={() => setRole("candidate")} className={`rounded-lg py-2.5 ${role === "candidate" ? "bg-white shadow" : "text-muted"}`}>
          Caut de lucru
        </button>
        <button type="button" onClick={() => setRole("company")} className={`rounded-lg py-2.5 ${role === "company" ? "bg-white shadow" : "text-muted"}`}>
          Pentru companii
        </button>
      </div>
      {role === "company" && (
        <Field error={errors.companyName}>
          <input className={`field ${errors.companyName ? "err" : ""}`} placeholder="Numele companiei" value={f.companyName} onChange={set("companyName")} />
        </Field>
      )}
      <Field error={errors.name}>
        <input className={`field ${errors.name ? "err" : ""}`} placeholder="Nume și Prenume" value={f.name} onChange={set("name")} autoComplete="name" />
      </Field>
      <Field error={errors.email}>
        <input className={`field ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="E-mail" value={f.email} onChange={set("email")} autoComplete="email" />
      </Field>
      <Field error={errors.password}>
        <input className={`field ${errors.password ? "err" : ""}`} type="password" placeholder="Parola" value={f.password} onChange={set("password")} autoComplete="new-password" />
      </Field>
      <button className="btn btn-primary w-full" disabled={busy}>
        Cont nou
      </button>
      <p className="text-center text-sm text-muted">
        Ai deja cont?{" "}
        <Link href="/ro/login" className="font-semibold text-primary">
          Intră
        </Link>
      </p>
    </form>
  );
}

export function CvForm() {
  const { user } = useApp();
  const router = useRouter();
  const [f, setF] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: "", position: "", city: "Chișinău", salary: "", experience: "", about: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  if (done)
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#e3f5e1] text-3xl text-[#1a9b3c]">✓</div>
        <p className="text-xl font-bold">Smart CV a fost creat!</p>
        <div className="mt-5 grid gap-2">
          <Link href="/ro/profile" className="btn btn-primary">
            Profil
          </Link>
          <Link href="/ro/vacancies" className="btn btn-ghost">
            Caută joburi
          </Link>
        </div>
      </div>
    );

  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErrors({});
        const d = await post("/api/cv", f);
        setBusy(false);
        if (d.ok) {
          setDone(true);
          router.refresh();
        } else setErrors(d.errors ?? {});
      }}
    >
      <Field error={errors.position}>
        <input className={`field ${errors.position ? "err" : ""}`} placeholder="Funcția dorită" value={f.position} onChange={set("position")} />
      </Field>
      <Field error={errors.name}>
        <input className={`field ${errors.name ? "err" : ""}`} placeholder="Nume și Prenume" value={f.name} onChange={set("name")} autoComplete="name" />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field error={errors.email}>
          <input className={`field ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="E-mail" value={f.email} onChange={set("email")} autoComplete="email" disabled={Boolean(user)} />
        </Field>
        <Field error={errors.phone}>
          <input className={`field ${errors.phone ? "err" : ""}`} type="tel" inputMode="tel" placeholder="Telefon" value={f.phone} onChange={set("phone")} autoComplete="tel" />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <select className="field" value={f.city} onChange={set("city")} aria-label="Oraș">
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input className="field" placeholder="Salariu dorit" value={f.salary} onChange={set("salary")} />
      </div>
      <input className="field" placeholder="Experiență" value={f.experience} onChange={set("experience")} />
      <textarea className="field" rows={4} placeholder="Despre mine" value={f.about} onChange={set("about")} />
      {!user && (
        <Field error={errors.password}>
          <input className={`field ${errors.password ? "err" : ""}`} type="password" placeholder="Parola" value={f.password} onChange={set("password")} autoComplete="new-password" />
        </Field>
      )}
      <button className="btn btn-primary w-full" disabled={busy}>
        Creează CV
      </button>
      {!user && (
        <p className="text-center text-sm text-muted">
          Ai un CV pe site?{" "}
          <Link href="/ro/login" className="font-semibold text-primary">
            Intră
          </Link>
        </p>
      )}
    </form>
  );
}

export function VacancyForm() {
  const { user } = useApp();
  const router = useRouter();
  const [f, setF] = useState({ title: "", category: "it", city: "Chișinău", salary: "", employment: "Normă întreagă", description: "", companyName: "", email: user?.email ?? "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErrors({});
        const d = await post("/api/vacancy", f);
        setBusy(false);
        if (d.ok && d.url) {
          router.push(d.url);
          router.refresh();
        } else setErrors(d.errors ?? {});
      }}
    >
      <Field error={errors.title}>
        <input className={`field ${errors.title ? "err" : ""}`} placeholder="Funcția" value={f.title} onChange={set("title")} />
      </Field>
      <Field error={errors.category}>
        <select className="field" value={f.category} onChange={set("category")} aria-label="Rubrica">
          {ALL_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <select className="field" value={f.city} onChange={set("city")} aria-label="Oraș">
          <option>La distanță</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input className="field" placeholder="Salariu" value={f.salary} onChange={set("salary")} />
      </div>
      <select className="field" value={f.employment} onChange={set("employment")} aria-label="Tipul angajării">
        <option>Normă întreagă</option>
        <option>Normă parțială</option>
        <option>Program flexibil</option>
      </select>
      <textarea className="field" rows={5} placeholder="Descriere" value={f.description} onChange={set("description")} />
      <Field error={errors.companyName}>
        <input className={`field ${errors.companyName ? "err" : ""}`} placeholder="Numele companiei" value={f.companyName} onChange={set("companyName")} />
      </Field>
      {!user && (
        <>
          <Field error={errors.email}>
            <input className={`field ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="E-mail" value={f.email} onChange={set("email")} autoComplete="email" />
          </Field>
          <Field error={errors.password}>
            <input className={`field ${errors.password ? "err" : ""}`} type="password" placeholder="Parola" value={f.password} onChange={set("password")} autoComplete="new-password" />
          </Field>
        </>
      )}
      <button className="btn btn-primary w-full" disabled={busy}>
        Adaugă anunț
      </button>
      <p className="text-center text-xs text-muted">Primul anunț - gratuit. Fiecare următor - 4 MDL</p>
    </form>
  );
}

export function PriceForm({ plans, initialPlan = "" }: { plans: string[]; initialPlan?: string }) {
  const { toast } = useApp();
  const [f, setF] = useState({ plan: initialPlan, company: "", phone: "", contact: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      id="pay"
      className="space-y-3"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErrors({});
        const d = await post("/api/price-request", f);
        setBusy(false);
        if (d.ok) {
          toast("Mulțumim! Te vom contacta în curând.");
          setF({ plan: initialPlan, company: "", phone: "", contact: "", email: "" });
        } else setErrors(d.errors ?? {});
      }}
    >
      <p className="text-sm text-muted">Câmpurile marcate * cu asterisc, sunt obligatorii.</p>
      <Field error={errors.plan}>
        <select className={`field ${errors.plan ? "err" : ""}`} value={f.plan} onChange={set("plan")} aria-label="Alege tariful">
          <option value="">Alege tariful *</option>
          {plans.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </Field>
      <p className="text-sm text-[#34364a]">
        Dacă nu știi ce variantă să alegi, contactează-ne la numărul de telefon: <a href="tel:+37369619917" className="font-bold text-primary">+373 69619917</a> - te ajutăm.
      </p>
      <Field error={errors.company}>
        <input className={`field ${errors.company ? "err" : ""}`} placeholder="Numele companiei*" value={f.company} onChange={set("company")} />
      </Field>
      <Field error={errors.phone}>
        <input className={`field ${errors.phone ? "err" : ""}`} type="tel" inputMode="tel" placeholder="Telefonul*" value={f.phone} onChange={set("phone")} />
      </Field>
      <input className="field" placeholder="Persoana de contact" value={f.contact} onChange={set("contact")} />
      <Field error={errors.email}>
        <input className={`field ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="E-mail-ul*" value={f.email} onChange={set("email")} />
      </Field>
      <button className="btn btn-primary w-full" disabled={busy}>
        Trimite
      </button>
    </form>
  );
}
