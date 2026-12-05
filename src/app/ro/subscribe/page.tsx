import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata: Metadata = { title: "Primiți Joburi prin E-mail - Rabota.md" };

export default function Page() {
  return (
    <div className="container-x max-w-[820px] pt-4">
      <Crumbs items={[{ href: "/ro", label: "Principala" }, { label: "Primiți Joburi prin E-mail" }]} />
      <h1 className="mb-4 text-[26px] font-extrabold">Primiți Joburi prin E-mail</h1>
      <SubscribeForm page />
    </div>
  );
}
