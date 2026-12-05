import type { Metadata } from "next";
import PricesPage from "@/components/PricesPage";

export const metadata: Metadata = { title: "Premium joburi - Rabota.md" };

export default function Page() {
  return <PricesPage mode="brand" title="Premium joburi" />;
}
