import type { Metadata } from "next";
import { siteConfig } from "../config/site.ts";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Monta sufixo de região de atendimento somente quando confirmada via
 * variável de ambiente (nunca inventa cidades não atendidas).
 */
export function withConfirmedRegion(baseText: string): string {
  const region = siteConfig.contact.serviceRegion;
  if (!region) return baseText;
  return `${baseText} Atendimento em ${region}.`;
}

/**
 * Retorna canonical absoluto usando a origem pública configurada (nunca localhost).
 */
export function getCanonicalUrl(
  path: string,
  origin: string | null = siteConfig.publicOrigin
): string | undefined {
  if (!origin) return undefined;
  const base = origin.replace(/\/$/, "");
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = getCanonicalUrl(path);
  const isHome = path === "/";
  const fullTitle = isHome
    ? `${siteConfig.brandName} — ${title}`
    : `${title} | ${siteConfig.brandName}`;

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    keywords,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      type,
      locale: "pt_BR",
      siteName: siteConfig.brandName,
      url: canonicalUrl,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
