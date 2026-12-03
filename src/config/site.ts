import {
  buildWhatsAppLink,
  normalizeWhatsAppNumber,
  type WhatsAppOrigin,
} from "./whatsapp.ts";

function cleanEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

export function isLocalhostUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "::1"
    );
  } catch {
    return true;
  }
}

export function normalizeHttpUrl(raw: string | undefined): string | null {
  const cleaned = cleanEnv(raw);
  if (!cleaned) return null;
  const candidate = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  try {
    const parsed = new URL(candidate);
    if (
      (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
      (!parsed.hostname.includes(".") && !isLocalhostUrl(parsed.origin))
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function normalizeSiteUrl(raw: string | undefined): {
  siteUrl: string;
  hasOfficialDomain: boolean;
} {
  const normalized = normalizeHttpUrl(raw);
  if (!normalized || isLocalhostUrl(normalized)) {
    return {
      siteUrl: "http://localhost:3000",
      hasOfficialDomain: false,
    };
  }
  return {
    siteUrl: normalized,
    hasOfficialDomain: true,
  };
}

export interface SiteUrlResolution {
  siteUrl: string;
  publicOrigin: string | null;
  hasConfirmedPublicDomain: boolean;
  isPreviewDeploy: boolean;
  allowIndexing: boolean;
}

/**
 * Resolve URL pública e política de indexação de forma segura:
 * - Nunca usa localhost em sitemap/canonical de produção na Vercel.
 * - Nunca indexa deploys de preview (VERCEL_ENV === "preview").
 * - Só ativa indexação pública quando NEXT_PUBLIC_SITE_URL (não-localhost)
 *   estiver confirmada em ambiente não-preview e NEXT_PUBLIC_ALLOW_INDEXING
 *   não for explicitamente "false".
 */
export function resolveSiteUrlConfig(
  env: Record<string, string | undefined> = process.env
): SiteUrlResolution {
  const explicitSiteUrl = normalizeHttpUrl(env.NEXT_PUBLIC_SITE_URL);
  const vercelEnv = cleanEnv(env.VERCEL_ENV);
  const vercelProdHost = cleanEnv(env.VERCEL_PROJECT_PRODUCTION_URL);
  const vercelHost = cleanEnv(env.VERCEL_URL);

  const isPreviewDeploy = vercelEnv === "preview";

  const vercelFallbackOrigin =
    vercelEnv === "production" && vercelProdHost
      ? normalizeHttpUrl(`https://${vercelProdHost.replace(/^https?:\/\//i, "")}`)
      : vercelHost
        ? normalizeHttpUrl(`https://${vercelHost.replace(/^https?:\/\//i, "")}`)
        : null;

  const resolvedPublicOrigin =
    (explicitSiteUrl && !isLocalhostUrl(explicitSiteUrl)
      ? explicitSiteUrl
      : null) ??
    (vercelFallbackOrigin && !isLocalhostUrl(vercelFallbackOrigin)
      ? vercelFallbackOrigin
      : null);

  const hasConfirmedPublicDomain = Boolean(
    explicitSiteUrl && !isLocalhostUrl(explicitSiteUrl)
  );

  const explicitDisallow = env.NEXT_PUBLIC_ALLOW_INDEXING === "false";
  const explicitAllow = env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

  const allowIndexing =
    !isPreviewDeploy &&
    !explicitDisallow &&
    (hasConfirmedPublicDomain || (explicitAllow && Boolean(resolvedPublicOrigin)));

  return {
    siteUrl: resolvedPublicOrigin ?? explicitSiteUrl ?? "http://localhost:3000",
    publicOrigin: resolvedPublicOrigin,
    hasConfirmedPublicDomain,
    isPreviewDeploy,
    allowIndexing,
  };
}

/**
 * WhatsApp oficial confirmado pelo proprietário (Roberto Gomes).
 * Pode ser sobrescrito via NEXT_PUBLIC_WHATSAPP_NUMBER / NEXT_PUBLIC_PHONE_DISPLAY.
 */
const CONFIRMED_DEFAULT_WHATSAPP_DIGITS = "559484196062";
const CONFIRMED_DEFAULT_PHONE_DISPLAY = "+55 (94) 8419-6062";

const urlResolution = resolveSiteUrlConfig(process.env);
const whatsappDigits =
  normalizeWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ??
  CONFIRMED_DEFAULT_WHATSAPP_DIGITS;
const phoneDisplay =
  cleanEnv(process.env.NEXT_PUBLIC_PHONE_DISPLAY) ??
  (whatsappDigits === CONFIRMED_DEFAULT_WHATSAPP_DIGITS
    ? CONFIRMED_DEFAULT_PHONE_DISPLAY
    : null);

export const siteConfig = {
  brandName: "ALVES ELÉTRICA",
  brandTagline: "Soluções Elétricas Profissionais",
  slogan: "Soluções elétricas com compromisso, qualidade e garantia.",
  ownerName: "Roberto Gomes",
  experienceYears: 20,
  siteUrl: urlResolution.siteUrl,
  publicOrigin: urlResolution.publicOrigin,
  hasOfficialDomain: urlResolution.hasConfirmedPublicDomain,
  isPreviewDeploy: urlResolution.isPreviewDeploy,
  allowIndexing: urlResolution.allowIndexing,
  contact: {
    whatsappDigits,
    hasWhatsApp: Boolean(whatsappDigits),
    phoneDisplay,
    email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    serviceRegion: cleanEnv(process.env.NEXT_PUBLIC_SERVICE_REGION),
    businessHours: cleanEnv(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  },
  legal: {
    cnpj: null as string | null,
    address: null as string | null,
  },
  robertoPhotos: {
    panelField: {
      src: "/images/roberto/roberto-painel-campo.jpg",
      alt: "Roberto Gomes em atuação profissional em campo junto a painel elétrico industrial",
    },
    warehouseField: {
      src: "/images/roberto/roberto-galpao-campo.jpg",
      alt: "Registro de campo em estrutura de galpão com iluminação aérea e plataforma elevatória",
    },
    platformField: {
      src: "/images/roberto/roberto-plataforma-altura.jpg",
      alt: "Roberto Gomes em atendimento elétrico em plataforma elevatória dentro de galpão",
    },
  },
  illustrativeImages: {
    hero: {
      src: "/images/illustrative/hero-industrial-electrical.jpg",
      alt: "",
    },
    corporate: {
      src: "/images/illustrative/corporate-infrastructure.jpg",
      alt: "Imagem ilustrativa de infraestrutura elétrica corporativa e quadro de distribuição organizado",
    },
    commercialPanel: {
      src: "/images/illustrative/comercial-panel.png",
      alt: "Imagem ilustrativa de inspeção técnica em quadro elétrico de ambiente comercial",
    },
    industrialPanel: {
      src: "/images/illustrative/industrial-panel.png",
      alt: "Imagem ilustrativa de montagem e organização de painel elétrico industrial",
    },
    automationPanel: {
      src: "/images/illustrative/automation-panel.png",
      alt: "Imagem ilustrativa de verificação técnica em painel elétrico de alta precisão",
    },
  },
} as const;

export function getWhatsAppHref(
  originOrMessage?: WhatsAppOrigin | string,
  originOverride?: WhatsAppOrigin
): {
  href: string;
  isExternal: boolean;
  isConfigured: boolean;
  message: string;
} {
  const knownOrigins: WhatsAppOrigin[] = [
    "geral",
    "residencial",
    "comercial",
    "industrial",
    "manutencao",
    "outros",
    "empresarial",
    "profissional",
  ];

  if (
    originOrMessage &&
    knownOrigins.includes(originOrMessage as WhatsAppOrigin)
  ) {
    return buildWhatsAppLink({
      digits: siteConfig.contact.whatsappDigits,
      origin: originOrMessage as WhatsAppOrigin,
    });
  }

  return buildWhatsAppLink({
    digits: siteConfig.contact.whatsappDigits,
    origin: originOverride ?? "geral",
    customMessage: originOrMessage,
  });
}
