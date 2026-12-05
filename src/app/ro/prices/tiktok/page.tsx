import type { Metadata } from "next";
import PricesPage from "@/components/PricesPage";

export const metadata: Metadata = { title: "Adaugă JobStories - Rabota.md" };

export default function Page() {
  return <PricesPage mode="tiktok" title="Adaugă JobStories" />;
}
