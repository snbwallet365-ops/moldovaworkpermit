import type { Metadata } from "next";
import PricesPage from "@/components/PricesPage";

export const metadata: Metadata = { title: "VIP joburi - Rabota.md" };

export default function Page() {
  return <PricesPage mode="vip" title="VIP joburi" />;
}
