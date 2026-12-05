import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/ro",
    name: "Rabota.md — Lucru în Moldova",
    short_name: "Rabota.md",
    description: "Joburi în Moldova și Chișinău. Caută de lucru, creează un Smart CV și aplică în doar un click.",
    start_url: "/ro",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "ro",
    categories: ["business", "productivity"],
    icons: [
      { src: "/pwa-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa-icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Caută joburi", url: "/ro/vacancies", icons: [{ src: "/pwa-icon/192", sizes: "192x192" }] },
      { name: "Creează CV", url: "/ro/registration/cv", icons: [{ src: "/pwa-icon/192", sizes: "192x192" }] },
      { name: "Adaugă anunț", url: "/ro/registration/vacancy", icons: [{ src: "/pwa-icon/192", sizes: "192x192" }] },
    ],
  };
}
