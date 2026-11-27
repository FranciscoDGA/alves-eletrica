import {
  buildWhatsAppLink,
  normalizeWhatsAppNumber,
  type WhatsAppOrigin,
} from "./whatsapp.ts";

function cleanEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

export function normalizeSiteUrl(raw: string | undefined): {
  siteUrl: string;
  hasOfficialDomain: boolean;
} {
  const cleaned = cleanEnv(raw);
  if (!cleaned) {
    return { siteUrl: "http://localhost:3000", hasOfficialDomain: false };
  }

  const withProtocol = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { siteUrl: "http://localhost:3000", hasOfficialDomain: false };
    }
    return {
      siteUrl: parsed.origin,
      hasOfficialDomain: true,
    };
  } catch {
    return { siteUrl: "http://localhost:3000", hasOfficialDomain: false };
  }
}

const resolvedSite = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
const whatsappDigits = normalizeWhatsAppNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
);

export const siteConfig = {
  brandName: "ALVES ELÉTRICA",
  brandTagline: "Soluções Elétricas Profissionais",
  slogan: "Soluções elétricas com compromisso, qualidade e garantia.",
  ownerName: "Roberto Gomes",
  experienceYears: 20,
  siteUrl: resolvedSite.siteUrl,
  hasOfficialDomain: resolvedSite.hasOfficialDomain,
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  contact: {
    whatsappDigits,
    phoneDisplay: cleanEnv(process.env.NEXT_PUBLIC_PHONE_DISPLAY),
    email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    serviceRegion: cleanEnv(process.env.NEXT_PUBLIC_SERVICE_REGION),
    businessHours: cleanEnv(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  },
  legal: {
    cnpj: null as string | null,
    address: null as string | null,
  },
  illustrativeImages: {
    hero: {
      src: "/images/illustrative/hero-industrial-electrical.jpg",
      alt: "Imagem ilustrativa de sala técnica com painéis e infraestrutura elétrica industrial",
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
