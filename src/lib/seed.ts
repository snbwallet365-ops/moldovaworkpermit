import { db } from "@/db";
import { companies, cvs, jobs } from "@/db/schema";
import { count } from "drizzle-orm";
import {
  BEST_ADS,
  CATEGORIES,
  CITIES,
  EXTRA_CATEGORIES,
  LOGO_BASE,
  SEED_COMPANIES,
  SEED_JOB_TITLES,
  slugify,
} from "@/lib/data";

const SALARIES = [
  "8 000 MDL",
  null,
  "12 000 MDL",
  "600 USD net",
  "15 000 MDL",
  null,
  "1 000 EUR",
  "10 000 MDL",
  "18 000 MDL",
  "800 USD net",
];

const EMPLOYMENT = ["Normă întreagă", "Normă întreagă", "Normă întreagă", "Program flexibil", "Normă parțială"];

const SEED_CITIES = ["Chișinău", "Chișinău", "Chișinău", "Bălți", "Chișinău", "Orhei", "Cahul", "Chișinău", "Ungheni", "Soroca"];

export function buildDescription(title: string, company: string): string {
  return [
    `${company} angajează: ${title}.`,
    "Responsabilități:",
    "- Îndeplinirea sarcinilor aferente funcției, în conformitate cu fișa postului;",
    "- Colaborarea cu echipa și raportarea rezultatelor;",
    "- Respectarea procedurilor și standardelor companiei.",
    "Cerințe:",
    "- Seriozitate, responsabilitate și dorință de dezvoltare;",
    "- Abilități de comunicare;",
    "- Experiența în domeniu constituie un avantaj.",
    "Oferim:",
    "- Salariu motivant și plata la timp;",
    "- Program de lucru stabil;",
    "- Colectiv prietenos și oportunități de dezvoltare profesională.",
    "Dacă ești interesat, apasă butonul „Aplică” și trimite-ne CV-ul tău.",
  ].join("\n");
}

let seeding: Promise<void> | null = null;

async function run() {
  const [{ value }] = await db.select({ value: count() }).from(companies);
  if (value > 0) return;

  await db.insert(companies).values(
    SEED_COMPANIES.map((c) => ({
      slug: c.slug,
      name: c.name,
      logo: LOGO_BASE + c.logo,
      description: c.description ?? "Angajăm:",
    })),
  );

  const pool = SEED_COMPANIES;
  const rows: (typeof jobs.$inferInsert)[] = [];
  let hours = 1;
  let n = 0;

  for (const ad of BEST_ADS) {
    const comp = pool.find((c) => c.slug === ad.company)!;
    const cat =
      ad.company === "unifun" || ad.company === "lnm-it-tehnologie"
        ? "it"
        : ad.company === "linella1"
          ? "marketing"
          : ad.company === "mantis"
            ? "production"
            : "medicine";
    rows.push({
      slug: slugify(ad.title).slice(0, 80),
      title: ad.title,
      companySlug: comp.slug,
      companyName: comp.name,
      categorySlug: cat,
      profession: ad.title.split(/[|–—(,]/)[0].trim(),
      city: "Chișinău",
      salary: /USD/.test(ad.title) ? null : "12 000 MDL",
      employment: "Normă întreagă",
      description: buildDescription(ad.title, comp.name),
      vip: true,
      createdAt: new Date(Date.now() - hours++ * 3600_000),
    });
  }

  for (const cat of [...CATEGORIES, ...EXTRA_CATEGORIES]) {
    const titles = SEED_JOB_TITLES[cat.slug] ?? [];
    const reps = cat.slug === "it" ? 2 : 3;
    for (let r = 0; r < reps; r++) {
      for (const title of titles) {
        const comp = pool[(n * 7 + r * 3) % pool.length];
        rows.push({
          slug: slugify(title),
          title,
          companySlug: comp.slug,
          companyName: comp.name,
          categorySlug: cat.slug,
          profession: title,
          city: cat.slug === "remote" ? "La distanță" : cat.slug === "abroad" ? "Peste hotare" : SEED_CITIES[n % SEED_CITIES.length],
          salary: SALARIES[n % SALARIES.length],
          employment: EMPLOYMENT[n % EMPLOYMENT.length],
          description: buildDescription(title, comp.name),
          vip: n % 9 === 0,
          createdAt: new Date(Date.now() - (hours++ * 5 + (n % 4) * 3) * 3600_000),
        });
        n++;
      }
    }
  }

  for (let i = 0; i < rows.length; i += 100) {
    await db.insert(jobs).values(rows.slice(i, i + 100));
  }

  const people = [
    ["Andrei Rusu", "Programator PHP", "Chișinău", "25 000 MDL"],
    ["Elena Ciobanu", "Contabil", "Chișinău", "15 000 MDL"],
    ["Ion Munteanu", "Șofer categoria C", "Bălți", "14 000 MDL"],
    ["Maria Popa", "Manager de vânzări", "Chișinău", "18 000 MDL"],
    ["Victor Lungu", "System Administrator", "Chișinău", "22 000 MDL"],
    ["Natalia Croitoru", "Specialist Marketing", "Chișinău", "16 000 MDL"],
    ["Dumitru Gutu", "Bucătar", "Orhei", "12 000 MDL"],
    ["Irina Stratan", "Asistent medical", "Cahul", "11 000 MDL"],
    ["Sergiu Moraru", "QA Engineer", "Chișinău", "20 000 MDL"],
    ["Olga Vrabie", "Operator Call Center", "Chișinău", "9 000 MDL"],
  ];
  await db.insert(cvs).values(
    people.map(([name, position, city, salary], i) => ({
      name,
      position,
      city,
      salary,
      experience: `${2 + (i % 6)} ani experiență în domeniu`,
      about: "Caut un loc de muncă stabil într-o echipă profesionistă.",
      createdAt: new Date(Date.now() - (i + 1) * 7200_000),
    })),
  );
  void CITIES;
}

export function ensureSeed(): Promise<void> {
  if (!seeding) {
    seeding = run().catch((e) => {
      seeding = null;
      throw e;
    });
  }
  return seeding;
}
