import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://alves-eletrica.vercel.app";
  return ["/", "/sobre", "/servicos", "/empresas", "/projetos", "/depoimentos", "/contato"].map((p) => ({
    url: base + p,
    lastModified: new Date(),
  }));
}