import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import PricesClient, { type PricesMode } from "@/components/PricesClient";

export default function PricesPage({ mode, title }: { mode: PricesMode; title: string }) {
  return (
    <div className="container-x pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { href: "/ro/prices", label: "Prețuri și servicii" }, ...(mode !== "all" ? [{ label: title }] : [])]} />
      <h1 className="text-[28px] font-extrabold leading-tight lg:text-[36px]">{mode === "all" ? "Găsește cei mai buni angajați" : title}</h1>
      <p className="mt-2 text-lg font-semibold text-[#34364a]">
        1 preț — 3 proiecte!
        <br />
        <span className="font-normal">Rabota.md, Lucru.md și JobJob.md</span>
      </p>
      <PricesClient mode={mode} />
      <section className="card mt-5 flex items-center gap-4 p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e8eefc] text-2xl font-bold text-primary">V</div>
        <div>
          <h2 className="text-lg font-bold">Contactați-l pe Vladimir</h2>
          <p className="text-sm text-muted">Managerul tău personal Vladimir</p>
          <a href="tel:+37369619917" className="font-bold text-primary">
            +373 696-19917
          </a>
        </div>
      </section>
      <p className="mt-5 text-center text-sm text-muted">
        <Link href="/ro/reviews" className="font-semibold text-primary">
          Voi ne scrieți — noi ne lăudăm 💪 🏆 🙏
        </Link>
      </p>
    </div>
  );
}
