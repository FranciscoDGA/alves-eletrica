import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedArticles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  // Usa exclusivamente a origem pública configurada/Vercel — nunca localhost em produção.
  // Caso não haja origem pública (ex.: ambiente local sem NEXT_PUBLIC_SITE_URL), retorna vazio
  // para impedir emissão de URLs http://localhost:3000 no sitemap.
  if (!siteConfig.publicOrigin) {
    return [];
  }

  const baseUrl = siteConfig.publicOrigin.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/empresas", priority: 0.9, changeFrequency: "monthly" },
    { path: "/servicos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.9, changeFrequency: "monthly" },
    { path: "/sobre", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projetos", priority: 0.7, changeFrequency: "monthly" },
    { path: "/depoimentos", priority: 0.7, changeFrequency: "monthly" },
    { path: "/conteudos", priority: 0.7, changeFrequency: "weekly" },
    { path: "/politica-de-privacidade", priority: 0.3, changeFrequency: "yearly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = getPublishedArticles().map(
    (article) => ({
      url: `${baseUrl}/conteudos/${article.slug}`,
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticEntries, ...articleEntries];
}
