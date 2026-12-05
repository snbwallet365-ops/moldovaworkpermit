import Link from "next/link";
import { BEST_ADS, BLOG_POSTS, CATEGORIES, HOME_LOGO_SLUGS, SEED_COMPANIES, LOGO_BASE } from "@/lib/data";
import Stories from "@/components/Stories";
import SubscribeForm from "@/components/SubscribeForm";
import { CompanyLogo } from "@/components/JobCard";
import { ensureSeed } from "@/lib/seed";

export const dynamic = "force-dynamic";

const ICONS: Record<string, string> = {
  it: "💻",
  buying: "🛒",
  autoritati: "🏛️",
  banks: "🏦",
  retail: "🛍️",
  accounting: "🧮",
  others: "🌱",
  languages: "🌐",
  managers: "👔",
  marketing: "📈",
  medicine: "⚕️",
  workers: "📦",
  calls: "🎧",
  office: "🗂️",
  production: "🏭",
  restaurants: "🍽️",
  executives: "⭐",
  transport: "🚚",
  sales: "🤝",
};

export default async function Home() {
  await ensureSeed();
  const logos = HOME_LOGO_SLUGS.map((s) => SEED_COMPANIES.find((c) => c.slug === s)!).filter(Boolean);
  return (
    <div className="container-x pt-4">
      <Stories />

      <h1 className="mt-4 text-[28px] font-extrabold leading-tight lg:text-[36px]">Lucru în Moldova</h1>

      <section className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/ro/vacancies/category/${c.slug}`} className="card flex items-center gap-3 p-3 transition active:scale-[0.98] hover:shadow-md">
            <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full text-xl" style={{ background: c.color }}>
              {ICONS[c.slug]}
            </span>
            <span className="text-[14px] font-semibold leading-snug">{c.name}</span>
          </Link>
        ))}
        <Link href="/ro/vacancies" className="card flex items-center gap-3 p-3 font-semibold text-primary transition active:scale-[0.98] hover:shadow-md">
          <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-primary text-xl text-white">→</span>
          <span className="text-[14px] leading-snug">Vezi toate rubricile</span>
        </Link>
      </section>

      <section className="mt-6">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {logos.map((c) => (
            <Link key={c.slug} href={`/ro/companies/${c.slug}`} title={c.name} className="card flex h-[64px] items-center justify-center p-2 transition hover:shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_BASE + c.logo} alt={c.name} width={100} height={50} loading="lazy" className="max-h-[48px] w-auto max-w-full object-contain" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Cele mai bune anunțuri</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BEST_ADS.map((ad, i) => {
            const comp = SEED_COMPANIES.find((c) => c.slug === ad.company)!;
            return (
              <Link key={i} href={`/ro/companies/${ad.company}`} className="card flex items-center gap-3 p-3 transition hover:shadow-md" title={ad.alt}>
                <CompanyLogo name={comp.name} logo={LOGO_BASE + comp.logo} size={52} />
                <span className="min-w-0 text-[13.5px] font-semibold leading-snug line-clamp-3">{ad.alt}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-3 sm:grid-cols-2">
        {BLOG_POSTS.map((p) => (
          <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="card block overflow-hidden transition hover:shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.title} title={p.title} width={300} height={200} loading="lazy" className="h-[190px] w-full object-cover" />
            <p className="p-4 text-[15px] font-semibold leading-snug">{p.title}</p>
          </a>
        ))}
      </section>

      <section className="mt-8">
        <SubscribeForm />
      </section>

      <section className="seo-text card mt-8 p-5 lg:p-8">
        <h2 style={{ marginTop: 0 }}>Lucru în Chișinău</h2>
        <p>
          Rabota.md este cea mai mare platformă de căutare de muncă din Moldova, creată special pentru cei care vor rapid, comod și ușor să își găsească locul în mediul profesional. În fiecare lună pe site apar sute de anunțuri de angajare noi de la companii verificate — cu salarii indicate, în toate domeniile de activitate, pentru specialiști cu experiență sau <Link href="/ro/vacancies/category/others">fără experiență de muncă</Link>, pentru cei care caută de lucru în Chișinău, regiuni, de la distanță sau <Link href="/ro/vacancies/category/abroad">lucru peste hotare</Link>.
        </p>
        <h2>Avantajele căutării de lucru pe Rabota.md</h2>
        <p>Noi propunem multe instrumente, care îți vor simplifica fiecare etapă de căutare a locului de muncă.</p>
        <ul>
          <li>Filtrează posturile vacante cum îți este comod: vezi numai joburile cu adevărat noi, care au salariul indicat sau sortează-le după alte criterii.</li>
          <li>Ascunde anunțurile care nu te mai interesează — elimină-le din fluxul tău printr-un singur click.</li>
          <li>Creează-ți un Smart CV în constructorul nostru gratuit, al cărui model corespunde cerințelor angajatorilor din Moldova.</li>
          <li>Expediază-ți CV-ul în doar un click pe site sau în aplicație și, la fel de ușor, atașează o scrisoare de intenție, pentru a atrage atenția angajatorului.</li>
          <li>Primește notificări despre recepționarea și vizualizarea CV-urilor tale pentru a nu-ți mai face griji dacă au ajuns sau se află în spam.</li>
          <li>Află primul despre noile funcții vacante <Link href="/ro/subscribe">abonându-te la notificările pe email</Link>.</li>
          <li>
            Caută de lucru unde și când vrei: în troleu, de pe fotoliu și chiar la lucru cu ajutorul site-ului nostru, adaptat la toate dispozitivele, și aplicației, disponibile pe{" "}
            <a href="https://play.google.com/store/apps/details?id=md.rabota&hl=ro" target="_blank" rel="noopener noreferrer">Google Play</a> și{" "}
            <a href="https://apps.apple.com/md/app/rabota-md/id1086573431" target="_blank" rel="noopener noreferrer">App Store</a>.
          </li>
          <li>Află ultimele <a href="https://blog.rabota.md/ro" target="_blank" rel="noopener noreferrer">știri de pe piața muncii</a> și trendurile, studiază ratingurile salariilor și sfaturile pentru o carieră de succes în blogul Rabota.md.</li>
        </ul>
        <h3>Cum să începi căutarea unui loc de muncă?</h3>
        <ul>
          <li><Link href="/ro/registration">Înregistrează-te pe Rabota.md</Link>, pentru a accesa gratuit toate posturile disponibile pentru candidați.</li>
          <li><Link href="/ro/registration/cv">Creează un Smart CV</Link> profesional, pentru a atrage angajatorii.</li>
          <li>Setează filtre și abonări, pentru a nu rata funcțiile vacante potrivite.</li>
          <li>Aplică la anunțurile de angajare! Noi îți recomandăm să expediezi săptămânal 10-15 CV-uri.</li>
        </ul>
        <p>
          Rabota.md se dezvoltă încontinuu pentru ca și căutarea ta de lucru în Chișinău și în afara acestuia să devină mai rapidă, simplă și sigură. Toate posturile vacante trec printr-o moderare manuală și sunt actuale. Chiar dacă îți cauți primul loc de muncă, permanent sau sezonier, sau o treaptă nouă în carieră, din oficiu sau <Link href="/ro/vacancies/category/remote">lucru de la distanță</Link> — noi suntem mereu alături de tine.
        </p>
      </section>
    </div>
  );
}
