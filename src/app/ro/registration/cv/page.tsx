import type { Metadata } from "next";
import { CvForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Creează CV - Rabota.md" };

export default function Page() {
  return (
    <div className="container-x max-w-[640px] pt-6">
      <div className="card p-6">
        <h1 className="mb-1 text-2xl font-extrabold">Creează CV</h1>
        <p className="mb-4 text-sm text-muted">Creează Smart CV pentru a primi răspunsuri de la companii și discuta cu ei prin CHAT.</p>
        <CvForm />
      </div>
    </div>
  );
}
