import type { Metadata } from "next";
import PricesPage from "@/components/PricesPage";

export const metadata: Metadata = { title: "Prețuri și servicii - Rabota.md" };

export default function Page() {
  return <PricesPage mode="all" title="Prețuri și servicii" />;
}
