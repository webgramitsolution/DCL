import { pages, company, url } from "./data";
export const base = process.env.SITE_URL || "https://dcl.webgramitsolution.com";
export const meta = (i: number) => ({
  title: (i ? pages[i][1] : "Biotechnology & Bioengineering") + " | " + company,
  description: pages[i][3],
  alternates: { canonical: url(i) },
  openGraph: { images: ["/" + i + ".webp"] },
});
