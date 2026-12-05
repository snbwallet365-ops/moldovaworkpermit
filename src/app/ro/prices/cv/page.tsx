import type { Metadata } from "next";
import PricesPage from "@/components/PricesPage";

export const metadata: Metadata = { title: "Acces la baza de CV-uri - Rabota.md" };

export default function Page() {
  return <PricesPage mode="cv" title="Acces la baza de CV-uri" />;
}
