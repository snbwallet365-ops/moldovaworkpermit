"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";

export type CardJob = {
  id: number;
  slug: string;
  title: string;
  companySlug: string;
  companyName: string;
  city: string;
  salary: string | null;
  employment: string;
  vip: boolean;
  logo: string | null;
  when: string;
};

export function CompanyLogo({ name, logo, size = 56 }: { name: string; logo: string | null; size?: number }) {
  const [broken, setBroken] = useState(false);
  if (!logo || broken) {
    return (
      <span
        className="flex shrink-0 items-center justify-center rounded-xl bg-[#e8eefc] font-bold text-primary"
        style={{ width: size, height: size, fontSize: size * 0.38 }}
      >
        {name.trim().slice(0, 1).toUpperCase()}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setBroken(true)}
      className="shrink-0 rounded-xl border border-line bg-white object-contain"
      style={{ width: size, height: size }}
    />
  );
}

export default function JobCard({ job }: { job: CardJob }) {
  const { openApply, hidden, hide, restore, favs, toggleFav, toast } = useApp();
  const isHidden = hidden.includes(job.id);
  const fav = favs.includes(job.id);

  if (isHidden) {
    return (
      <div className="card flex items-center justify-between gap-3 px-4 py-3 text-sm text-muted">
        <span>Anunț ascuns: {job.title}</span>
        <button type="button" onClick={() => restore(job.id)} className="shrink-0 font-semibold text-primary">
          Anulează
        </button>
      </div>
    );
  }

  const href = `/ro/joburi/${job.slug}/${job.id}`;
  return (
    <article className={`card relative p-4 transition hover:shadow-md ${job.vip ? "ring-1 ring-[#ffd89a]" : ""}`}>
      <div className="flex gap-3">
        <Link href={`/ro/companies/${job.companySlug}`} aria-label={job.companyName} className="shrink-0">
          <CompanyLogo name={job.companyName} logo={job.logo} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[16.5px] font-bold leading-snug">
              <Link href={href} className="hover:text-primary">
                {job.title}
              </Link>
            </h3>
            <div className="-mr-1 -mt-1 flex shrink-0 items-center">
              <button
                type="button"
                aria-label="Salvează"
                aria-pressed={fav}
                onClick={() => {
                  toggleFav(job.id);
                  toast(fav ? "Eliminat din salvate" : "Salvat");
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full active:bg-[#eef1f7]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={fav ? "#e5484d" : "none"} stroke={fav ? "#e5484d" : "currentColor"} strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Ascunde"
                title="Ascunde"
                onClick={() => {
                  hide(job.id);
                  toast("Anunțul a fost ascuns");
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted active:bg-[#eef1f7]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          <Link href={`/ro/companies/${job.companySlug}`} className="mt-0.5 block text-[14px] text-muted hover:text-primary">
            {job.companyName}
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#34364a]">
            {job.salary && <span className="font-bold text-[#0f8a3c]">{job.salary}</span>}
            <span>📍 {job.city}</span>
            <span className="text-muted">{job.employment}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[12.5px] text-muted">
          {job.vip && <span className="mr-2 rounded-full bg-[#fff0d6] px-2 py-0.5 text-[11px] font-bold text-[#c26a00]">VIP</span>}
          {job.when}
        </span>
        <button type="button" className="btn btn-primary !px-5 !py-2.5 !text-sm" onClick={() => openApply({ id: job.id, title: job.title })}>
          Aplică
        </button>
      </div>
    </article>
  );
}
