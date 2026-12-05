"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="btn btn-ghost !px-4 !py-2.5"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/ro");
        router.refresh();
      }}
    >
      Ieșire
    </button>
  );
}
