import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";

export const metadata: Metadata = { title: "Recenziile clienților Rabota.md" };

const BASE = "https://rabota-md-prod.s3.amazonaws.com/website_files/reviews/";

const REVIEWS: { img: string; title: string; author?: string; text: string }[] = [
  { img: "image_6aad0d816705a.png", title: "Efectul a fost necomparabil!", text: "Efectul de la anuntul pe site-ul dvs a fost necomparabil mai bun. Am selectat numar bun de persoane. Incepem angajarile!" },
  { img: "image_6a9a79d7aff6e.jpeg", title: "Am închis posturile vacante în câteva zile", author: "Tatyana Butkovskaia, VIZAJE-NICA", text: "Cu ajutorul dumneavoastră, am acoperit nevoile noastre de specialiști. Astăzi am avut deja interviurile și de luni vom începe colaborarea. Vă mulțumim și vă dorim mulți clienți!" },
  { img: "volta.png", title: "Merci rabota.md pentru colaborare profesionistă.", author: "Echipa resurse umane Volta.", text: "Merci rabota.md pentru colaborare profesionistă. Avem deja o colaborare pe parcursul a multor ani si implicarea voastră de fiecare dată a fost operativă si cu rezultat pe masura. Cu mare încredere confirm ca sunteti sursa cea mai sigura pentru suplinirea pozițiilor vacante a companiei noastre." },
  { img: "joinup.jpg", title: "Nivel înalt al serviciilor", author: "Nataliia Polupan, Recruiter „Join Up”", text: "Bună ziua, vă mulțumesc foarte mult pentru ajutor! Serviciile oferite sunt la un nivel înalt. Vom utiliza în continuare platforma dumneavoastră." },
  { img: "juliusmeinl.png", title: "Apreciez profesionalismul și contribuția pe care o aduceți mediului HR din Moldova", author: "Veronica Zapanovici, HR-Manager Julius Meinl", text: "Țin să mulțumesc frumos echipei Rabota pentru Raportul anual al pieței muncii din Moldova. Conține informație utilă și bine structurată, o să-l studiez cu mare drag. Apreciez profesionalismul dvs. și contribuția pe care o aduceți mediului HR din Moldova." },
  { img: "RM_guvernul.png", title: "Avem rezultate bune", author: "Artur Mija - Secretar general al Guvernului", text: "Avem rezultate bune, a crescut semnificativ numărul de aplicanți!" },
  { img: "medpark180.gif", title: "Totul se îndeplineste operativ si calitativ. Vă multumesc că sunteti!", author: "Viorica Dodiţă, HR manager ICS \"Health Forever International\" SRL", text: "Multumesc pentru ajutor în procesul de recrutare. Datorită plasării anunturilor de angajare pe site-ul Dvs. noi primim foarte multe CV-uri si apoi facem selectia. Noi, în calitate de clienti, suntem satisfăcuti de receptivitatea la toate cerintele noastre, permanent schimbătoare. Totul se îndeplineste operativ si calitativ. Vă multumesc că sunteti!" },
  { img: "airport_180.gif", title: "Am primit peste 400 de CV-uri pentru postul vacant publicat!", author: "Alexandra Vitcovscaia, asistent director general, \"Airport Chisinau\"", text: "Mulțumim pentru colaborare! Am primit peste 400 de CV-uri pentru postul vacant publicat la Dvs. pe site. Pe viitor vom reveni cu alte posturi vacante. Cele bune!" },
  { img: "image_6a9a7c117880d.jpeg", title: "Vă multumim! Nici n-am sperat să găsim atît de rapid un specialist calificat.", author: "Mihail Popescu, director resurse umane CC AQUATRADE SRL", text: "Datorită ofertelor VIP de pe siteul Rabota.md noi am suplinit cu succes postul vacant de Manager Marketing. Sincer vorbind, nici n-am sperat să găsim atît de rapid un specialist calificat, care să corespundă tuturor cerințelor noastre. Mulțumim frumos siteului, sperăm la colaborare pe viitor. Vă urăm prosperitate şi bunăstare!" },
  { img: "image_6a8d796e50522.jpeg", title: "Sunteți cei mai buni!", author: "Alina Olărița, Poienița Picilor", text: "Au venit foarte multe persoane, și pot să spun că, din toate anunțurile plasate, doar la rabota.md au fost cei mai mulți candidați și CV care le-am primit. Voi recomanda cu încredere. Sunteți cei mai buni!" },
  { img: "mocanmedia.jpg", title: "Publicarea VIP ne-a adus mai multe aplicări relevante", author: "Olesea Mocan, Head of SMM MOCAN MEDIA", text: "Vă mulțumesc pentru oportunitatea de a testa funcția VIP. Aceasta ne-a ajutat într-adevăr să atragem mai multe aplicări corespunzătoare." },
  { img: "oamenisikilometri.jpg", title: "Ne-a plăcut că pe site există Scoringul CV-urilor", author: "Polina Cupcea, OAMENI și KILOMETRI", text: "Vă mulțumesc enorm! Ați făcut o treabă excelentă! Nici nu ne-am așteptat la atâtea CV-uri. Ne-a plăcut mult faptul că pe site există Scoringul CV-urilor, ca o evaluare orientativă." },
  { img: "expertvision.png", title: "Vom lucra doar cu voi", author: "Vladimir Daud, Expert Vision", text: "Am primit multe CV-uri și deja lucrăm cu un candidat. Rezultatele sunt cu adevărat impresionante. Ne-au sunat chiar și toți concurenții voștri, dar pe viitor vom lucra doar cu voi. Suntem mulțumiți și când va fi necesar vom activa anunțurile VIP!" },
  { img: "parfart.png", title: "V-am recomandat cunoscuților", author: "CEO, PARF'ART", text: "Mi-au plăcut rezultatele colaborării noastre. V-am recomandat deja și cunoscuților mei pentru ca și ei să încerce VIP. Cu siguranță voi apela din nou la dvs.!" },
  { img: "bettyflora.jpg", title: "Platforma chiar lucrează", author: "Director creativ Bettyflora, Beatrice Isac", text: "Să știți că am rămas foarte mulțumită, platforma voastră chiar lucrează. Bravo și succese. Cu siguranță mai apelez la voi!" },
  { img: "aquadis.jpg", title: "Rezultatul ne-a depășit așteptările!", author: "Elena Vitu, Director Executiv la Școala de Înot AQUADIS", text: "Vă scriu pentru a vă mulțumi sincer pentru oferta dumneavoastră, care ne-a depășit așteptările. În doar trei zile am primit 65 de CV-uri, iar astăzi deja am avut primele interviuri. Cererea a fost atât de mare încât a fost necesar să suspendăm anunțul. Ne-ați convins să apelăm la serviciile Rabota.md pe viitor." },
  { img: "greenshop.png", title: "Am completat deja echipa. Vă mulțumim!", author: "Ecaterina - Manager Greenshop.md", text: "Bună ziua, Vă rugăm să opriți anunțul nostru, nu mai avem nevoie de atât de mulți candidați :) Am completat deja echipa. Vă mulțumim!" },
  { img: "chesolutions.jpg", title: "A fost foarte eficient", author: "Manager, Victoria", text: "Mulțumesc, a fost foarte eficient, am primit un feedback major, încă analizez CV-urile." },
  { img: "agrostoc.jpg", title: "Chiar în prima zi, am primit zeci de CV-uri!", author: "Maria Iutis, Manager Resurse Umane, Agrostoc", text: "Chiar în prima zi, am primit zeci de CV-uri, spre deosebire de alte site-uri! Aproape tot personalul l-am găsit! Mulțumim mult!" },
  { img: "confini.png", title: "Cel mai bun serviciu IT în Moldova", author: "Pavel Oprea", text: "Consider că la moment aveți cel mai bun serviciu IT din țară! Vă mulțumesc!" },
];

export default function Page() {
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Opiniile clienților" }]} />
      <h1 className="mb-1 text-[26px] font-extrabold">Voi ne scrieți — noi ne lăudăm 💪 🏆 🙏</h1>
      <p className="mb-5 text-muted">Recenziile clienților site-ului Rabota.md</p>
      <div className="grid gap-4 md:grid-cols-2">
        {REVIEWS.map((r) => (
          <article key={r.img} className="card p-5">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BASE + r.img} alt="Recenziile clienților site-ului Rabota.md" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl border border-line bg-white object-contain" />
              <h2 className="text-[16px] font-bold leading-snug">{r.title}</h2>
            </div>
            {r.author && <p className="mt-3 text-sm font-semibold text-primary">{r.author}</p>}
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#34364a]">{r.text}</p>
          </article>
        ))}
      </div>
      <section className="card mt-6 flex items-center gap-4 p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e8eefc] text-2xl font-bold text-primary">V</div>
        <div>
          <h2 className="text-lg font-bold">Contactați-l pe Vladimir</h2>
          <p className="text-sm text-muted">Managerul tău personal Vladimir</p>
          <Link href="/ro/prices" className="font-semibold text-primary">
            Prețuri și servicii
          </Link>
        </div>
      </section>
    </div>
  );
}
