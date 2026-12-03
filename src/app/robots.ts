import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Bloqueia rastreamento em ambientes de preview ou enquanto a URL pública
  // oficial de produção não estiver confirmada/autorizada para indexação.
  if (!siteConfig.allowIndexing || !siteConfig.publicOrigin) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteConfig.publicOrigin.replace(/\/$/, "")}/sitemap.xml`,
  };
}
