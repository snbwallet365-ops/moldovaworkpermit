import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-16 text-center">
      <h1 className="text-2xl font-extrabold">Cu părere de rău, această pagină nu există.</h1>
      <p className="mt-3 text-[#34364a]">Anunțul a fost deja șters sau ai introdus greșit adresa paginii.</p>
      <p className="mt-2 text-[#34364a]">Nu te întrista, pe site mai sunt multe anunțuri de angajare! Încearcă o nouă căutare.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link href="/ro" className="btn btn-ghost">
          Principala
        </Link>
        <Link href="/ro/vacancies" className="btn btn-primary">
          Vezi domeniile
        </Link>
      </div>
    </div>
  );
}
