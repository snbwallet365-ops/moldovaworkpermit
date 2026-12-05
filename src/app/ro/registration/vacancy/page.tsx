import type { Metadata } from "next";
import { VacancyForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Adaugă anunț - Rabota.md" };

export default function Page() {
  return (
    <div className="container-x max-w-[640px] pt-6">
      <div className="card p-6">
        <h1 className="mb-4 text-2xl font-extrabold">Adaugă anunț</h1>
        <VacancyForm />
      </div>
    </div>
  );
}
