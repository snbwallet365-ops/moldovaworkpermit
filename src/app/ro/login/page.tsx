import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/Forms";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Rabota.md - Intră" };

export default async function Page() {
  if (await getSessionUser()) redirect("/ro/profile");
  return (
    <div className="container-x max-w-[440px] pt-6">
      <div className="card p-6">
        <h1 className="mb-4 text-2xl font-extrabold">Intră în cont</h1>
        <LoginForm />
      </div>
    </div>
  );
}
