import type { Metadata } from "next";
import Link from "next/link";
import Crumbs from "@/components/Crumbs";

export const metadata: Metadata = { title: "Termenii și Condițiile - Rabota.md" };

export default function Page() {
  return (
    <div className="container-x max-w-[860px] pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Termenii și Condițiile" }]} />
      <article className="seo-text card p-5 lg:p-8">
        <h1 className="text-[26px] font-extrabold">Termenii și Condițiile</h1>
        <p>
          Compania ,,Mantis HR” SRL, prin intermediul platformei Rabota.md, acționează ca un antreprenor care oferă servicii a societății informaționale în conformitate cu Termenii și Condițiile, contra plată și/sau cu titlu gratuit (Rabota.md).
        </p>
        <p>
          Pagina web Rabota.md este gestionată de compania ,,Mantis HR” SRL, 1017600013007, adresa juridică: Republica Moldova, mun. Chișinău, MD-2009, str. Vasile Alecsandri 11, of. 53, rabota@rabota.md.
        </p>
        <p>
          Utilizarea site-ului presupune acceptarea{" "}
          <Link href="/ro/agreement">Politicii protecției datelor</Link> și a Termenilor și condițiilor de utilizare. Pentru întrebări ne puteți contacta la{" "}
          <a href="mailto:rabota@rabota.md">rabota@rabota.md</a>.
        </p>
      </article>
    </div>
  );
}
