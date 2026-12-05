export const LOGO_BASE = "https://rabota-md-prod.s3.amazonaws.com/images/uploads/";

export type Category = { slug: string; name: string; color: string };

export const CATEGORIES: Category[] = [
  { slug: "it", name: "IT, Programare", color: "#dbe7ff" },
  { slug: "buying", name: "Achiziții", color: "#ffe8cf" },
  { slug: "autoritati", name: "Autorități Publice", color: "#e3f5e1" },
  { slug: "banks", name: "Bănci, creditare", color: "#fff1c2" },
  { slug: "retail", name: "Comerț cu amănuntul", color: "#fde0ea" },
  { slug: "accounting", name: "Contabilitate, economiști", color: "#e5e0fb" },
  { slug: "others", name: "Joburi fără experiență", color: "#d6f3f1" },
  { slug: "languages", name: "Limbi străine, Traducători", color: "#ffe3d6" },
  { slug: "managers", name: "Manageri", color: "#dcecf9" },
  { slug: "marketing", name: "Marketing, publicitate, PR", color: "#f6e1fb" },
  { slug: "medicine", name: "Medicină, farmacie", color: "#d9f4e6" },
  { slug: "workers", name: "Muncitori auxiliari, hamali", color: "#fbe9c9" },
  { slug: "calls", name: "Operatori telefonici, Call centre", color: "#dbe7ff" },
  { slug: "office", name: "Personal birou", color: "#ffe8cf" },
  { slug: "production", name: "Producție", color: "#e3f5e1" },
  { slug: "restaurants", name: "Restaurante, Alimentație Publică", color: "#fff1c2" },
  { slug: "executives", name: "Top management", color: "#fde0ea" },
  { slug: "transport", name: "Transport, Logistică", color: "#e5e0fb" },
  { slug: "sales", name: "Vânzări", color: "#d6f3f1" },
];

export const EXTRA_CATEGORIES: Category[] = [
  { slug: "remote", name: "La distanță", color: "#ffe3d6" },
  { slug: "abroad", name: "Peste hotare", color: "#dcecf9" },
];

export const ALL_CATEGORIES = [...CATEGORIES, ...EXTRA_CATEGORIES];

export const CITIES = [
  "Chișinău",
  "Anenii Noi",
  "Bălți",
  "Basarabeasca",
  "Bender",
  "Briceni",
  "Cahul",
  "Călărași",
  "Cantemir",
  "Căușeni",
  "Ceadîr-Lunga",
  "Cimișlia",
  "Comrat",
  "Cricova",
  "Criuleni",
  "Dondușeni",
  "Drochia",
  "Dubăsari",
  "Edineț",
  "Fălești",
  "Florești",
  "Glodeni",
  "Hîncești",
  "Ialoveni",
  "Leova",
  "Leușeni",
  "Nisporeni",
  "Ocnița",
  "Orhei",
  "Rezina",
  "Rîbnița",
  "Rîșcani",
  "Sîngerei",
  "Șoldănești",
  "Soroca",
  "Ștefan Vodă",
  "Strășeni",
  "Taraclia",
  "Telenești",
  "Tiraspol",
  "Ungheni",
  "Vadul lui Vodă",
  "Vulcănești",
  "Peste hotare",
];

export const SEARCH_REGIONS = [
  "Toată Moldova",
  "La distanță",
  "Nordul Moldovei",
  "Centrul Moldovei",
  "Sudul Moldovei",
  ...CITIES,
];

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[șş]/gi, "s")
    .replace(/[țţ]/gi, "t")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function cityBySlug(slug: string): string | undefined {
  return CITIES.find((c) => slugify(c) === slug);
}

export function categoryBySlug(slug: string): Category | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug);
}

export type SeedCompany = {
  slug: string;
  name: string;
  logo: string;
  description?: string;
};

export const SEED_COMPANIES: SeedCompany[] = [
  { slug: "kommercheskaya-kompaniya", name: "KAMOTO", logo: "2024_03_05_16_27_59_logo_3.jpg" },
  { slug: "cia-transport", name: "CIA Transport", logo: "2026_11_02_15_31_53_logo_3.png" },
  { slug: "sarob-production", name: "Sarob Production", logo: "2024_11_18_16_41_56_logo_3.png" },
  { slug: "rodal-s", name: "Rodals", logo: "2019_03_27_16_13_25_logo_3.png" },
  { slug: "midnight-works", name: "Midnight Works", logo: "2022_09_28_14_54_08_logo_3.png" },
  {
    slug: "andy-s-pizza",
    name: "Andy's",
    logo: "2026_07_13_15_57_24_logo_3.png",
    description:
      "\"Andy's Pizza\" este cea mai largă rețea de restaurante din Republica Moldova. Inovatori ai artei culinare cu peste 1800 de specialiști și cu o experiență de peste 16 ani în domeniul alimentației publice.",
  },
  { slug: "zooterra", name: "Zooterra", logo: "2021_02_12_16_30_09_logo_3.png", description: "Приглашаем на работу:" },
  { slug: "castel-mimi", name: "Castel MIMI", logo: "2019_04_19_15_34_25_logo_3.png" },
  { slug: "linella", name: "Linella", logo: "2019_03_29_15_27_01_logo_3.png" },
  { slug: "boekestijn-transport-service", name: "EGALA SBC SRL", logo: "2025_12_01_16_54_04_logo_3.png" },
  { slug: "floramania-srl", name: "Boutique Mimi", logo: "2021_12_28_14_39_32_logo_3.jpg" },
  { slug: "plai-imobil", name: "Plai Imobil", logo: "2026_11_26_11_31_17_logo_3.jpg" },
  { slug: "monolith-gruppe", name: "Monolith-Gruppe", logo: "2019_05_08_13_36_00_logo_3.png" },
  { slug: "lapmol-srl", name: "Lapmol SRL", logo: "2021_11_19_09_47_20_logo_3.png" },
  { slug: "muncitorul-md", name: "Muncitorul.MD", logo: "2022_03_25_08_53_28_logo_3.jpg" },
  { slug: "di-trade-engineering-srl", name: "Di&Trade Engineering SRL", logo: "2019_04_04_13_45_14_logo_3.png" },
  { slug: "linia-directa", name: "Linia Directa", logo: "2026_10_19_15_56_08_logo_3.jpg" },
  { slug: "delice-d-ange", name: "Lume.Neobistro", logo: "2024_02_13_16_03_14_logo_3.png" },
  { slug: "mavita", name: "Mavita", logo: "2023_04_27_09_51_44_logo_3.png" },
  { slug: "bilim-pharmaceuticals", name: "Bilim Pharmaceuticals", logo: "2019_04_10_17_20_11_logo_3.png" },
  { slug: "dad-human-capital", name: "Dad Human Capital", logo: "2019_08_19_15_41_18_logo_3.png" },
  {
    slug: "telekommunikacionnaya-kompaniya",
    name: "Arax Impex SRL",
    logo: "2023_04_06_14_37_47_logo_3.png",
    description:
      "Compania „ARAX”, cunoscută și sub denumirea de „ARAX-IMPEX” SRL, este principalul furnizor al serviciilor de Internet în bandă largă și televiziune digitală interactivă IPTV în Republica Moldova.",
  },
  { slug: "salon-belle", name: "Salon Belle", logo: "2026_11_27_17_35_41_logo_3.jpg" },
  { slug: "merci", name: "Merci", logo: "2021_06_16_15_53_16_logo_3.jpg" },
  { slug: "Purcari", name: "Purcari Wineries PLC", logo: "2022_03_03_12_05_39_logo_3.png" },
  { slug: "scx-nord", name: "SCX NORD", logo: "2026_05_06_11_58_01_logo_3.png" },
  { slug: "etalon-prim", name: "Etalon Prim", logo: "2019_04_26_16_32_06_logo_3.png" },
  { slug: "darwin", name: "Darwin", logo: "2019_04_04_13_19_22_logo_3.png" },
  { slug: "bpm-beton", name: "BPM Beton", logo: "2024_11_21_16_03_30_logo_3.jpg" },
  { slug: "jysk", name: "JYSK", logo: "2019_04_01_15_16_49_logo_3.png" },
  {
    slug: "unifun",
    name: "Unifun",
    logo: "2023_09_06_09_42_01_logo_3.png",
    description:
      "Unifun — IT-компания, которая уже 14+ лет создаёт продукты для мобильных операторов. Нашими сервисами пользуются абоненты 130+ операторов в 70+ странах: от СНГ до Африки, Азии и Латинской Америки.",
  },
  { slug: "lnm-it-tehnologie", name: "LNM IT TEHNOLOGIE", logo: "2026_03_11_13_23_45_logo_3.jpg" },
  { slug: "metro-cash-carry5", name: "METRO Moldova", logo: "2024_06_28_11_55_40_logo_3.png" },
  { slug: "linella1", name: "Linella", logo: "2023_09_25_11_37_31_logo_3.png" },
  { slug: "mantis", name: "Mantis", logo: "2024_07_19_17_09_20_logo_3.png" },
  { slug: "kapto", name: "Kapto", logo: "2023_06_01_10_22_00_logo_3.png" },
  {
    slug: "alex-s-e",
    name: "Alex S&E",
    logo: "2019_04_13_09_35_21_logo_3.png",
    description:
      "Alex S&E” activează pe piața Moldovei de 25 ani Compania noastră este un producător şi distribuitor moldovenesc de cântare.",
  },
  {
    slug: "acvilin-grup",
    name: "Acvilin Grup",
    logo: "2022_10_06_17_20_28_logo_3.png",
    description:
      "ACVILIN GRUP Holding este o punte solidă între afaceri și consumator. Suntem o echipă mare și proactivă care ne ghidăm după deviza: „Bunuri de calitate prin servicii de calitate”.",
  },
  {
    slug: "add-grup",
    name: "ADD Grup",
    logo: "2019_04_13_09_50_56_logo_3.png",
    description:
      "Dezvoltarea și crearea sistemelor de evidență și gestionare a resurselor energetice. 26 de ani de experiență pe piața internațională. Proiecte realizate în peste 25 de țări de pe 5 continente.",
  },
  {
    slug: "alina-cosmetics",
    name: "Alina Cosmetics",
    logo: "2025_01_03_10_52_33_logo_3.png",
    description:
      "Rețeaua de magazine de produse chimice de uz casnic și îngrijire „Alina Cosmetics” este bine cunoscută în întreaga țară.",
  },
  {
    slug: "atehno",
    name: "Atehno",
    logo: "2025_08_12_12_35_07_logo_3.png",
    description:
      "ATEHNO - este cea mai mare rețea de retail în domeniul tehnologiilor de vârf, unde ne dezvoltăm constant și ne străduim să oferim clienților noștri cele mai relevante și interesante produse și servicii.",
  },
  {
    slug: "victoriabank",
    name: "VictoriaBank",
    logo: "2024_05_22_17_22_40_logo_3.png",
    description:
      "Victoriabank este un brand moldovenesc cu o poveste unică, autentică — un inovator de care se leagă primul card bancar, primul bancomat, prima aplicație mobilă și primul credit pentru micii antreprenori în Republica Moldova.",
  },
  {
    slug: "viatel",
    name: "Viatel",
    logo: "2026_11_25_11_40_55_logo_3.jpg",
    description:
      "Viatel este o companie de tip Contact Center BPO (Business Process Outsourcing), specializată în dezvoltarea, implementarea și gestionarea soluțiilor de externalizare a proceselor de business.",
  },
  {
    slug: "vitafor",
    name: "VITAFOR",
    logo: "2023_04_13_11_04_30_logo_3.png",
    description:
      "Vitafor este o companie autohtonă de distribuție a produselor alimentare en-gross.",
  },
  {
    slug: "zakaz-md",
    name: "Zakaz.md",
    logo: "2022_10_03_12_38_04_logo_3.png",
    description:
      "ZAKAZ.MD este o companie care oferă servicii de preluarea comenzilor și livrarea produselor.",
  },
  {
    slug: "yopeso",
    name: "Yopeso",
    logo: "2024_05_20_13_27_21_logo_3.png",
    description: "YOPESO is a fast growing company with international contacts, looking for a:",
  },
  {
    slug: "ultra",
    name: "Ultra",
    logo: "2021_10_05_14_04_12_logo_3.jpg",
    description:
      "ULTRA – de 26 de ani pe piața Republicii Moldova. Suntem o companie dinamică - lider în distribuția organizată la scară largă în IT, electrocasnice și software.",
  },
];

export const HOME_LOGO_SLUGS = [
  "kommercheskaya-kompaniya",
  "cia-transport",
  "sarob-production",
  "rodal-s",
  "midnight-works",
  "andy-s-pizza",
  "zooterra",
  "castel-mimi",
  "linella",
  "boekestijn-transport-service",
  "floramania-srl",
  "plai-imobil",
  "monolith-gruppe",
  "lapmol-srl",
  "muncitorul-md",
  "di-trade-engineering-srl",
  "linia-directa",
  "delice-d-ange",
  "mavita",
  "bilim-pharmaceuticals",
  "dad-human-capital",
  "telekommunikacionnaya-kompaniya",
  "salon-belle",
  "merci",
  "Purcari",
  "scx-nord",
  "etalon-prim",
  "darwin",
  "bpm-beton",
  "jysk",
];

export type BestAd = { title: string; company: string; alt: string };

export const BEST_ADS: BestAd[] = [
  { company: "unifun", title: "Junior Recruiter (без опыта / fără experiență) – 700 USD net", alt: "Junior Recruiter (без опыта / fără experiență) – 700 USD net Unifun" },
  { company: "lnm-it-tehnologie", title: "Ведущий онлайн трансляции (Broadcast Host)", alt: "Ведущий онлайн трансляции (Broadcast Host) LNM IT TEHNOLOGIE" },
  { company: "unifun", title: "Специалист Техподдержки (AnyKey), без опыта | Specialist Suport tehnic (AnyKey), fără experiență — 600–700 USD net", alt: "Специалист Техподдержки (AnyKey), без опыта | Specialist Suport tehnic (AnyKey), fără experiență — 600–700 USD net Unifun" },
  { company: "unifun", title: "IT Product Manager – 1 500 USD net", alt: "IT Product Manager – 1 500 USD net Unifun" },
  { company: "unifun", title: "Менеджер по клиентам, без опыта | Manager clienți, fără experiență – 800 USD net", alt: "Менеджер по клиентам, без опыта | Manager clienți, fără experiență – 800 USD net Unifun" },
  { company: "metro-cash-carry5", title: "Inspector Sanitar / Inspectoare Sanitară METRO Poșta Veche", alt: "Inspector Sanitar / Inspectoare Sanitară METRO Poșta Veche METRO Moldova" },
  { company: "linella1", title: "Specialist Marketing Promo", alt: "Specialist Marketing Promo Linella" },
  { company: "mantis", title: "Șef Producere | FOODBERRY", alt: "Șef Producere | FOODBERRY Mantis" },
];

export const BLOG_POSTS = [
  {
    href: "https://blog.rabota.md/ro/blog/cum-sa-joci-corect-secret-santa",
    img: "https://rabota-md.s3.eu-central-1.amazonaws.com/blog/image/blog/42637faf9a68eb2eb750d90dd8caaa6f.jpg",
    title: "Secret Santa 2026: cum organizezi jocul la muncă și ce cadouri să le dăruiești colegilor",
  },
  {
    href: "https://blog.rabota.md/ro/blog/scutirea",
    img: "https://rabota-md.s3.eu-central-1.amazonaws.com/blog/image/blog/31e2585e27bf77091a8629b09bfaefa7.jpg",
    title: "Scutirile personale și familiale în Moldova: ce se va schimba în 2027",
  },
];

export const STORIES = [
  { id: 186, src: "https://rabota-md-prod.s3.amazonaws.com/images/story/186/preview_6b127efc4c7bd.jpeg" },
  { id: 182, src: "https://rabota-md-prod.s3.amazonaws.com/images/story/182/preview_6afae3cbdb653.jpeg" },
  { id: 184, src: "https://rabota-md-prod.s3.amazonaws.com/images/story/184/preview_6b0832be962a9.jpeg" },
  { id: 185, src: "https://rabota-md-prod.s3.amazonaws.com/images/story/185/preview_6b0ec78ca6634.jpeg" },
];

export const IT_PROFESSIONS = [
  "System Administrator",
  "Manager de vânzări IT",
  "IT Support Engineer",
  "QA Engineer",
  "Business Analyst",
  "PHP Developer",
  "Administrator bază de date",
  "Administrator de rețea",
  "Manager de proiect",
  "AI Specialist",
];

export const SEED_JOB_TITLES: Record<string, string[]> = {
  it: ["System Administrator", "Manager de vânzări IT", "IT Support Engineer", "QA Engineer", "Business Analyst", "PHP Developer", "Administrator bază de date", "Administrator de rețea", "Manager de proiect", "AI Specialist"],
  buying: ["Specialist achiziții", "Manager achiziții", "Asistent achiziții"],
  autoritati: ["Specialist principal", "Consultant", "Inspector"],
  banks: ["Consultant clientelă", "Manager credite", "Casier"],
  retail: ["Vânzător-consultant", "Casier", "Merchandiser", "Șef magazin"],
  accounting: ["Contabil", "Contabil-șef", "Economist"],
  others: ["Operator introducere date", "Curier", "Asistent vânzări"],
  languages: ["Traducător", "Interpret", "Profesor de limbi străine"],
  managers: ["Manager de proiect", "Manager regional", "Manager departament"],
  marketing: ["Specialist Marketing", "SMM Manager", "Content Manager", "Designer grafic"],
  medicine: ["Farmacist", "Asistent medical", "Medic stomatolog"],
  workers: ["Hamal", "Muncitor auxiliar", "Femeie de serviciu"],
  calls: ["Operator Call Center", "Operator suport clienți", "Agent telemarketing"],
  office: ["Secretar", "Asistent administrativ", "Office Manager"],
  production: ["Operator producție", "Tehnolog", "Lăcătuș", "Inginer"],
  restaurants: ["Ospătar", "Bucătar", "Barista", "Barman"],
  executives: ["Director general", "Director financiar", "Director comercial"],
  transport: ["Șofer categoria C", "Curier", "Dispecer", "Logistician"],
  sales: ["Manager de vânzări", "Agent de vânzări", "Reprezentant comercial"],
  remote: ["Operator chat suport", "Redactor", "Programator Front-end"],
  abroad: ["Șofer camion internațional", "Muncitor în construcții", "Operator depozit"],
};
