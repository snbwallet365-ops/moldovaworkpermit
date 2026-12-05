import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import CookieBanner from "@/components/CookieBanner";
import PwaClient from "@/components/PwaClient";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Lucru în Moldova - 15 557 job|15 557 joburi|15 557 joburi în Chișinău pe site-ul de joburi — Rabota.md",
  description: "Rabota.md este cea mai mare platformă de căutare de muncă din Moldova. Joburi în Chișinău, regiuni, de la distanță sau peste hotare.",
  applicationName: "Rabota.md",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Rabota.md", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  icons: { apple: "/apple-icon" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();
  return (
    <html lang="ro">
      <body>
        <AppProvider user={user ? { name: user.name, email: user.email } : null}>
          <Header />
          <main className="app-main">{children}</main>
          <Footer />
          <BottomNav />
          <CookieBanner />
          <PwaClient />
        </AppProvider>
      </body>
    </html>
  );
}
