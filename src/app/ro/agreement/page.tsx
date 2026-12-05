import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";

export const metadata: Metadata = { title: "Politica protecției datelor - Rabota.md" };

export default function Page() {
  return (
    <div className="container-x max-w-[860px] pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Politica protecției datelor" }]} />
      <article className="seo-text card p-5 lg:p-8">
        <h1 className="text-[26px] font-extrabold">Politica privind protecția datelor cu caracter personal a portalului Rabota.md</h1>
        <p>
          Prezenta Politică privind protecția datelor cu caracter personal, are drept scop de a comunica în mod specific și transparent cu privire la modul în care sunt prelucrate datele cu caracter personal ale persoanelor fizice dar și măsurile generale privind protecția datelor cu caracter personal asigurate.
        </p>
        <p>
          Pagina web Rabota.md este gestionată de compania ,,Mantis HR” SRL, 1017600013007, adresa juridică: Republica Moldova, mun. Chișinău, MD-2009, str. Vasile Alecsandri 11, of. 53, rabota@rabota.md, în calitate de prestator al serviciilor societății informaționale și operator de date cu caracter personal.
        </p>
        <ul>
          <li>Colectarea datelor relevante — Colectăm și prelucrăm doar datele strict necesare și relevante</li>
          <li>Confidențialitatea — Protejăm conținutul comunicațiilor și datelor sensibile</li>
          <li>Politica de protecție a datelor cu caracter personal — Publicăm și actualizăm Nota de informare cu regularitate</li>
          <li>Garanții de utilizare — Utilizăm date doar în cazurile prevăzute de lege sau în baza consimțământului Dvs.</li>
          <li>Termenul de stocare a datelor — Stocăm datele pentru timpul necesar</li>
          <li>Asigurarea drepturilor subiecților de date — Noi proiectăm și oferim servicii care garantează realizarea drepturilor subiecților de date</li>
          <li>Nu se dezvăluie neautorizat — Nu vindem, Nu oferim și Nu dezvăluim datele Dvs. către persoane neautorizate</li>
        </ul>
        <p>
          Dreptul la rectificarea datelor personale: Aveți dreptul să ne cereți să rectificăm orice date inexacte pe care le avem despre dumneavoastră. Dreptul de opoziție („dreptul de a fi uitat”): Aveți dreptul să solicitați ștergerea datelor personale despre dvs. pe care le deținem. Dreptul de a obiecta: Aveți dreptul să Vă opuneți prelucrării datelor personale despre dvs. din motive legate de situația dvs. particulară.
        </p>
        <p>
          Drepturile subiectului de date pot fi realizate prin adresarea unei cereri la adresa juridică sau la adresa de email a operatorului de date cu caracter personal.
        </p>
        <h2 id="cookie-policy">Politica Cookie</h2>
        <p>
          Cookie - sunt acele informații care sunt colectate la accesarea paginii web Rabota.md, pentru a identifica utilizatorul care a accesat un anumit conținut informațional. Informația conținută de modulul cookie este setată de server și poate fi utilizată de respectivul server ori de câte ori utilizatorul vizitează site-ul web. Utilizarea modulelor cookie ne permite să Vă oferim anumite funcții și ne furnizează informații cu privire la vizitele pe site-ul web sau utilizarea aplicațiilor noastre.
        </p>
        <p>Data ultimei actualizări 9 iunie 2025</p>
      </article>
    </div>
  );
}
