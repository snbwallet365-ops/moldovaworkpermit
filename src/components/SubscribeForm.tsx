"use client";

import { useState } from "react";
import { CITIES } from "@/lib/data";

type View = "form" | "confirm" | "changed";

export default function SubscribeForm({ page = false }: { page?: boolean }) {
  const [position, setPosition] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Chișinău");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [exists, setExists] = useState(false);
  const [view, setView] = useState<View>("form");
  const [busy, setBusy] = useState(false);

  async function send(update: boolean) {
    setBusy(true);
    setErrors({});
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ position, name, email, city, update }),
      });
      const data = await res.json();
      if (data.ok) {
        setView(data.mode === "updated" ? "changed" : "confirm");
        setExists(false);
      } else {
        setErrors(data.errors ?? {});
        setExists(Boolean(data.exists));
      }
    } finally {
      setBusy(false);
    }
  }

  if (view === "confirm") {
    return (
      <div className="card p-6 text-center">
        <h2 className="text-xl font-bold">{page ? "Activeaza abonarea la joburi pe e-mailul tău." : "Confirmă abonarea la joburi"}</h2>
        <p className="mt-2 text-[#34364a]">
          {page
            ? "La adresa de e-mail indicată a fost expediată o scrisoare. Te rugăm să o deschizi și să confirmi abonarea - acceseaza link-ul de activare indicat."
            : "La adresa de e-mail indicată a fost transmis un link de confirmare. Accesează linkul pentru a activa abonarea la joburi."}
        </p>
        <p className="mt-2 text-sm text-muted">Nu uita să verifici mapa cu spam, actualizări și oferte.</p>
      </div>
    );
  }
  if (view === "changed") {
    return (
      <div className="card p-6 text-center">
        <h2 className="text-xl font-bold">{page ? "Abonarea ta la Anunțuri Noi a fost modificată cu succes. Mulțumim!" : "Modifică abonarea la joburi"}</h2>
        {!page && (
          <>
            <p className="mt-2 text-[#34364a]">La adresa de e-mail indicată a fost transmis linkul de modificare a abonării la joburi. Accesează linkul pentru a modifica setările de abonare.</p>
            <p className="mt-2 text-sm text-muted">Nu uita să verifici mapa cu spam, actualizări și oferte.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      className="card p-5"
      onSubmit={(e) => {
        e.preventDefault();
        void send(false);
      }}
      noValidate
    >
      <p className="mb-3 text-lg font-bold">Primește joburi pe E-mail:</p>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_1fr_auto]">
        <div>
          <input className={`field ${errors.position ? "err" : ""}`} placeholder="Indicați funcția" value={position} onChange={(e) => setPosition(e.target.value)} />
          {errors.position && <p className="err-text">{errors.position}</p>}
        </div>
        <div>
          <input className={`field ${errors.name ? "err" : ""}`} placeholder="Indicați prenumele" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
          {errors.name && <p className="err-text">{errors.name}</p>}
        </div>
        <div>
          <input
            className={`field ${errors.email ? "err" : ""}`}
            type="email"
            inputMode="email"
            placeholder="Indicați e-mail-ul dvs."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setExists(false);
            }}
            autoComplete="email"
          />
          {errors.email && <p className="err-text">{errors.email}</p>}
        </div>
        <select className="field" aria-label="Chișinău" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="La distanță">La distanță</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          Abonează-te
        </button>
      </div>
      {exists && (
        <p className="mt-3 rounded-xl bg-[#fff6e5] p-3 text-sm text-[#34364a]">
          E-mail <strong>{email}</strong> este deja indicat la abonare. Doriți sa modificați setările abonarii pentru acest E-mail?{" "}
          <button type="button" className="font-semibold text-primary underline" onClick={() => void send(true)}>
            Modificați setările abonarii!
          </button>
        </p>
      )}
    </form>
  );
}
