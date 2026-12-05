"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type ClientUser = { name: string; email: string } | null;
type ApplyJob = { id: number; title: string };

type Ctx = {
  user: ClientUser;
  openApply: (job: ApplyJob) => void;
  toast: (msg: string) => void;
  hidden: number[];
  hide: (id: number) => void;
  restore: (id: number) => void;
  favs: number[];
  toggleFav: (id: number) => void;
  ready: boolean;
};

const AppCtx = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const c = useContext(AppCtx);
  if (!c) throw new Error("AppProvider missing");
  return c;
}

function loadList(key: string): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "number") : [];
  } catch {
    return [];
  }
}

export default function AppProvider({ user, children }: { user: ClientUser; children: ReactNode }) {
  const [hidden, setHidden] = useState<number[]>([]);
  const [favs, setFavs] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<ApplyJob | null>(null);
  const [done, setDone] = useState<{ registered: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHidden(loadList("rm_hidden"));
    setFavs(loadList("rm_favs"));
    setReady(true);
  }, []);

  const toast = useCallback((m: string) => {
    setMsg(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2600);
  }, []);

  const persist = (key: string, v: number[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  };

  const hide = useCallback((id: number) => {
    setHidden((h) => {
      const n = h.includes(id) ? h : [...h, id];
      persist("rm_hidden", n);
      return n;
    });
  }, []);
  const restore = useCallback((id: number) => {
    setHidden((h) => {
      const n = h.filter((x) => x !== id);
      persist("rm_hidden", n);
      return n;
    });
  }, []);
  const toggleFav = useCallback(
    (id: number) => {
      setFavs((f) => {
        const n = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
        persist("rm_favs", n);
        return n;
      });
    },
    [],
  );

  const value = useMemo<Ctx>(
    () => ({ user, openApply: setApplyJob, toast, hidden, hide, restore, favs, toggleFav, ready }),
    [user, toast, hidden, hide, restore, favs, toggleFav, ready],
  );

  return (
    <AppCtx.Provider value={value}>
      {children}
      {applyJob && (
        <ApplyModal
          job={applyJob}
          user={user}
          onClose={() => setApplyJob(null)}
          onDone={(registered) => {
            setApplyJob(null);
            setDone({ registered });
          }}
        />
      )}
      {done && <AppliedModal registered={done.registered} onClose={() => setDone(null)} />}
      {msg && (
        <div
          className="anim-fade fixed left-1/2 z-[120] -translate-x-1/2 rounded-full bg-[#121223] px-5 py-3 text-sm font-medium text-white shadow-xl"
          style={{ bottom: "calc(var(--tabbar-h) + var(--safe-bottom) + 18px)" }}
          role="status"
        >
          {msg}
        </div>
      )}
    </AppCtx.Provider>
  );
}

function Overlay({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return (
    <div
      className="anim-fade fixed inset-0 z-[110] flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </div>
  );
}

function ApplyModal({
  job,
  user,
  onClose,
  onDone,
}: {
  job: ApplyJob;
  user: ClientUser;
  onClose: () => void;
  onDone: (registered: boolean) => void;
}) {
  const [tab, setTab] = useState<"attach" | "site">(user ? "site" : "attach");
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [file, setFile] = useState<string>("");
  const [letterOpen, setLetterOpen] = useState(false);
  const [letter, setLetter] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setErrors({});
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.id,
          name,
          phone,
          email,
          letter: (letterOpen ? letter : "") + (file ? `\n[CV atașat: ${file}]` : ""),
        }),
      });
      const data = await res.json();
      if (data.ok) onDone(Boolean(data.registered));
      else setErrors(data.errors ?? {});
    } catch {
      setErrors({ job: "Nu s-a reușit trimiterea. Încearcă din nou." });
    } finally {
      setBusy(false);
    }
  }

  const letterBlock = (
    <div className="mt-3">
      <button type="button" className="flex items-center gap-2 text-sm font-medium text-primary" onClick={() => setLetterOpen((v) => !v)}>
        <span className="text-lg leading-none">{letterOpen ? "−" : "+"}</span> Adaugă o scrisoare de intenție
      </button>
      {letterOpen && (
        <div className="mt-2">
          <textarea className={`field min-h-28 ${errors.letter ? "err" : ""}`} value={letter} onChange={(e) => setLetter(e.target.value)} rows={4} />
          {errors.letter && <p className="err-text">{errors.letter}</p>}
        </div>
      )}
    </div>
  );

  return (
    <Overlay onClose={onClose}>
      <div className="anim-sheet modal-body w-full max-w-[460px] rounded-t-3xl bg-white p-5 pb-[calc(20px+var(--safe-bottom))] sm:rounded-3xl">
        <div className="mb-3 flex items-center justify-between">
          <p className="pr-3 text-[13px] font-medium leading-snug text-muted line-clamp-2">{job.title}</p>
          <button type="button" onClick={onClose} className="shrink-0 text-sm font-semibold text-primary" title="Închide">
            Închide
          </button>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-[#eef1f7] p-1 text-sm font-semibold">
          <button type="button" onClick={() => setTab("attach")} className={`rounded-lg py-2.5 ${tab === "attach" ? "bg-white shadow" : "text-muted"}`}>
            Atașează CV-ul
          </button>
          <button type="button" onClick={() => setTab("site")} className={`rounded-lg py-2.5 ${tab === "site" ? "bg-white shadow" : "text-muted"}`}>
            CV de pe site
          </button>
        </div>

        {tab === "attach" && (
          <div className="space-y-3">
            <h3 className="text-xl font-bold">Atașează CV-ul</h3>
            <div>
              <input className={`field ${errors.name ? "err" : ""}`} placeholder="Nume și Prenume" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              {errors.name && <p className="err-text">{errors.name}</p>}
            </div>
            <div>
              <input className={`field ${errors.phone ? "err" : ""}`} placeholder="Telefon" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
              {errors.phone && <p className="err-text">{errors.phone}</p>}
            </div>
            <div>
              <input className={`field ${errors.email ? "err" : ""}`} placeholder="E-mail" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              {errors.email && <p className="err-text">{errors.email}</p>}
            </div>
            <label className="field flex cursor-pointer items-center justify-between gap-2 text-[15px] text-muted">
              <span className="truncate">{file || "Atașează CV-ul"}</span>
              <span className="text-primary">📎</span>
              <input type="file" className="hidden" accept=".pdf,.doc,.docx,.rtf,.txt" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
            </label>
            {letterBlock}
            {errors.job && <p className="err-text">{errors.job}</p>}
            <button type="button" className="btn btn-primary w-full" onClick={submit} disabled={busy}>
              {busy ? "..." : "Trimite CV-ul"}
            </button>
          </div>
        )}

        {tab === "site" && !user && (
          <div className="py-2 text-center">
            <p className="text-lg font-semibold leading-snug">
              Creează Smart CV
              <br />
              pentru a primi răspunsuri de la companii
              <br /> și discuta cu ei prin <span className="text-primary">CHAT</span>.
            </p>
            <Link href="/ro/registration/cv" onClick={onClose} className="btn btn-primary mt-5 w-full">
              Creează CV
            </Link>
            <p className="mt-4 text-sm text-muted">
              Ai un CV pe site?{" "}
              <Link href="/ro/login" onClick={onClose} className="font-semibold text-primary">
                Intră
              </Link>
            </p>
          </div>
        )}

        {tab === "site" && user && (
          <div className="space-y-3">
            <h3 className="text-xl font-bold">Trimite CV-ul</h3>
            <p className="rounded-xl bg-[#f3f6fd] p-3 text-sm">
              <b>{user.name}</b>
              <br />
              <span className="text-muted">{user.email}</span>
            </p>
            {letterBlock}
            {errors.job && <p className="err-text">{errors.job}</p>}
            {(errors.name || errors.email) && <p className="err-text">{errors.name || errors.email}</p>}
            <button type="button" className="btn btn-primary w-full" onClick={submit} disabled={busy}>
              {busy ? "..." : "Trimite CV-ul"}
            </button>
          </div>
        )}
      </div>
    </Overlay>
  );
}

function AppliedModal({ registered, onClose }: { registered: boolean; onClose: () => void }) {
  return (
    <Overlay onClose={onClose}>
      <div className="anim-pop m-4 w-full max-w-[400px] rounded-3xl bg-white p-7 text-center sm:m-0">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#e3f5e1] text-3xl text-[#1a9b3c]">✓</div>
        <p className="text-2xl font-bold">Aplicat!</p>
        {!registered && (
          <p className="mt-3 text-[15px] leading-relaxed text-[#34364a]">
            Candidații înregistrați pe site primesc mai des răspunsuri de la angajatori și pot comunica direct cu ei prin{" "}
            <Link href="/ro/registration/cv" onClick={onClose} className="font-semibold text-primary">
              CHAT
            </Link>
            .
          </p>
        )}
        <button type="button" className="btn btn-ghost mt-6 w-full" onClick={onClose} title="Închide">
          Închide
        </button>
      </div>
    </Overlay>
  );
}
