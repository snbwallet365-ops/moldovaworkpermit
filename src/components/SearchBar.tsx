"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { SEARCH_REGIONS } from "@/lib/data";

function Inner() {
  const router = useRouter();
  const sp = useSearchParams();
  const [type, setType] = useState(sp.get("type") || "jobs");
  const [q, setQ] = useState(sp.get("q") || "");
  const [city, setCity] = useState(sp.get("city") || "Toată Moldova");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    p.set("type", type);
    if (q.trim()) p.set("q", q.trim());
    if (city && city !== "Toată Moldova") p.set("city", city);
    router.push(`/ro/search?${p.toString()}`);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 lg:flex-row" role="search">
      <div className="grid grid-cols-[110px_1fr] gap-2 lg:flex lg:flex-1">
        <select aria-label="Joburi" value={type} onChange={(e) => setType(e.target.value)} className="field !w-auto lg:!w-[140px]">
          <option value="jobs">Joburi</option>
          <option value="cv">CV-uri</option>
          <option value="companies">Companii</option>
        </select>
        <input
          className="field lg:flex-1"
          type="search"
          enterKeyHint="search"
          placeholder="Indică jobul"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Indică jobul"
        />
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-2 lg:flex">
        <select aria-label="Toată Moldova" value={city} onChange={(e) => setCity(e.target.value)} className="field lg:!w-[220px]">
          {SEARCH_REGIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary px-7">
          Caută
        </button>
      </div>
    </form>
  );
}

export default function SearchBar() {
  return (
    <Suspense fallback={<div className="h-[50px]" />}>
      <Inner />
    </Suspense>
  );
}
