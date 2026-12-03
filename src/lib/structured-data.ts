import { siteConfig } from "../config/site.ts";
import type { ServiceCategory } from "../types/site.ts";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Serializa JSON-LD escapando `<` como `\u003c` para impedir fechamento
 * acidental ou malicioso da tag `<script>` (proteção contra XSS).
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function absoluteUrl(path: string): string | undefined {
  if (!siteConfig.publicOrigin) return undefined;
  const base = siteConfig.publicOrigin.replace(/\/$/, "");
  if (path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Schema.org Organization — utiliza apenas fatos verificados.
 * Nunca inclui CNPJ, endereço comercial/residencial, avaliações ou nº de funcionários.
 */
export function buildOrganizationJsonLd(
  config: typeof siteConfig = siteConfig
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.brandName,
    description:
      "Soluções elétricas profissionais para empresas, indústrias, comércios, condomínios, galpões, contêineres e residências, sob responsabilidade de Roberto Gomes com 20 anos de experiência profissional.",
    slogan: config.slogan,
    founder: {
      "@type": "Person",
      name: config.ownerName,
    },
  };

  if (config.hasOfficialDomain) {
    schema.url = config.siteUrl.replace(/\/$/, "");
    schema.logo = `${config.siteUrl.replace(/\/$/, "")}/icon.svg`;
  }

  if (config.contact.phoneDisplay || config.contact.email) {
    const contactPoint: Record<string, unknown> = {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["Portuguese"],
    };
    if (config.contact.phoneDisplay) {
      contactPoint.telephone = config.contact.phoneDisplay;
    }
    if (config.contact.email) {
      contactPoint.email = config.contact.email;
    }
    if (config.contact.serviceRegion) {
      contactPoint.areaServed = config.contact.serviceRegion;
    }
    schema.contactPoint = [contactPoint];
  }

  return schema;
}

/**
 * Schema.org Electrician (subtipo de HomeAndConstructionBusiness / LocalBusiness).
 * Preenche exclusivamente campos verificados e omite endereço, coordenadas,
 * horário, CNPJ, certificações e avaliações enquanto não forem confirmados.
 * Endereço residencial do proprietário nunca é publicado.
 */
export function buildElectricianJsonLd(
  config: typeof siteConfig = siteConfig
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: config.brandName,
    description:
      "Serviços elétricos profissionais, instalações elétricas e manutenção elétrica para empresas, indústrias, galpões, comércios, condomínios, contêineres e residências.",
    founder: {
      "@type": "Person",
      name: config.ownerName,
    },
    knowsAbout: [
      "Serviços elétricos",
      "Instalações elétricas",
      "Manutenção elétrica",
      "Instalações elétricas comerciais",
      "Instalações elétricas industriais",
      "Manutenção elétrica empresarial",
      "Instalações elétricas para galpões",
      "Serviços elétricos para empresas",
    ],
  };

  if (config.hasOfficialDomain) {
    schema.url = config.siteUrl.replace(/\/$/, "");
  }
  if (config.contact.phoneDisplay) {
    schema.telephone = config.contact.phoneDisplay;
  }
  if (config.contact.email) {
    schema.email = config.contact.email;
  }
  if (config.contact.serviceRegion) {
    schema.areaServed = {
      "@type": "AdministrativeArea",
      name: config.contact.serviceRegion,
    };
  }
  if (config.contact.businessHours) {
    schema.openingHours = config.contact.businessHours;
  }

  return schema;
}

/**
 * Schema.org BreadcrumbList para páginas internas.
 */
export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const resolvedItem = absoluteUrl(item.path);
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(resolvedItem ? { item: resolvedItem } : {}),
      };
    }),
  };
}

/**
 * Schema.org Service / OfferCatalog para categorias de serviços confirmadas.
 */
export function buildServicesJsonLd(
  categories: ServiceCategory[],
  config: typeof siteConfig = siteConfig
): Record<string, unknown> {
  const provider: Record<string, unknown> = {
    "@type": "Electrician",
    name: config.brandName,
  };
  if (config.hasOfficialDomain) {
    provider.url = config.siteUrl.replace(/\/$/, "");
  }

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Categorias de Serviços Elétricos — ${config.brandName}`,
    itemListElement: categories.map((category, index) => {
      const serviceUrl = absoluteUrl(`/servicos#${category.slug}`);
      const serviceNode: Record<string, unknown> = {
        "@type": "Service",
        name: category.title,
        description: category.shortDescription,
        serviceType: category.title,
        audience: {
          "@type": "Audience",
          audienceType: category.audience,
        },
        provider,
        ...(serviceUrl ? { url: serviceUrl } : {}),
      };

      if (config.contact.serviceRegion) {
        serviceNode.areaServed = config.contact.serviceRegion;
      }

      return {
        "@type": "ListItem",
        position: index + 1,
        item: serviceNode,
      };
    }),
  };
}

/**
 * Schema.org Article para artigos informativos futuros quando publicados.
 */
export function buildArticleJsonLd(article: {
  title: string;
  excerpt: string;
  slug: string;
  topic: string;
  publishedAt: string;
  updatedAt?: string;
  authorName: string;
}): Record<string, unknown> {
  const articleUrl = absoluteUrl(`/conteudos/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.topic,
    inLanguage: "pt-BR",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    ...(articleUrl
      ? {
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
          },
        }
      : {}),
  };
}
