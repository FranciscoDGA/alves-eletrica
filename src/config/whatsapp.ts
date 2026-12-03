export type WhatsAppOrigin =
  | "geral"
  | "residencial"
  | "comercial"
  | "industrial"
  | "manutencao"
  | "outros"
  | "empresarial"
  | "profissional";

export interface WhatsAppCallToAction {
  id: string;
  label: string;
  fallbackLabel: string;
  description: string;
  origin: WhatsAppOrigin;
  suggestedService: string;
  suggestedClientType: "pessoa_fisica" | "pessoa_juridica";
}

export const whatsappMessagesByOrigin: Record<WhatsAppOrigin, string> = {
  geral: "Olá! Gostaria de solicitar um orçamento com a Alves Elétrica.",
  profissional:
    "Olá! Gostaria de falar com um profissional da Alves Elétrica sobre uma demanda elétrica.",
  empresarial:
    "Olá! Gostaria de solicitar atendimento empresarial com a Alves Elétrica.",
  residencial:
    "Olá! Gostaria de solicitar um orçamento residencial com a Alves Elétrica.",
  comercial:
    "Olá! Gostaria de solicitar um orçamento comercial com a Alves Elétrica.",
  industrial:
    "Olá! Gostaria de solicitar um orçamento industrial com a Alves Elétrica.",
  manutencao:
    "Olá! Gostaria de conversar sobre contrato de manutenção elétrica com a Alves Elétrica.",
  outros:
    "Olá! Gostaria de informações e orçamento para outros serviços elétricos com a Alves Elétrica.",
};

export const whatsappQuickActions: WhatsAppCallToAction[] = [
  {
    id: "orcamento",
    label: "Solicitar orçamento",
    fallbackLabel: "Pedir orçamento",
    description: "Envie os detalhes do seu projeto ou necessidade",
    origin: "geral",
    suggestedService: "Orçamento Comercial / Corporativo",
    suggestedClientType: "pessoa_juridica",
  },
  {
    id: "profissional",
    label: "Falar com um profissional",
    fallbackLabel: "Solicitar contato",
    description: "Atendimento direto com Roberto Gomes",
    origin: "profissional",
    suggestedService: "Outros Serviços Elétricos",
    suggestedClientType: "pessoa_fisica",
  },
  {
    id: "empresarial",
    label: "Solicitar atendimento empresarial",
    fallbackLabel: "Atendimento empresarial",
    description: "Indústrias, galpões, empresas e contratos",
    origin: "empresarial",
    suggestedService: "Orçamento Industrial / Galpões",
    suggestedClientType: "pessoa_juridica",
  },
];

export const whatsappOriginOptions: Array<{
  origin: WhatsAppOrigin;
  label: string;
  serviceCategory: string;
  clientType: "pessoa_fisica" | "pessoa_juridica";
}> = [
  {
    origin: "residencial",
    label: "Orçamento residencial",
    serviceCategory: "Orçamento Residencial",
    clientType: "pessoa_fisica",
  },
  {
    origin: "comercial",
    label: "Orçamento comercial",
    serviceCategory: "Orçamento Comercial / Corporativo",
    clientType: "pessoa_juridica",
  },
  {
    origin: "industrial",
    label: "Orçamento industrial",
    serviceCategory: "Orçamento Industrial / Galpões",
    clientType: "pessoa_juridica",
  },
  {
    origin: "manutencao",
    label: "Contrato de manutenção",
    serviceCategory: "Contrato de Manutenção",
    clientType: "pessoa_juridica",
  },
  {
    origin: "outros",
    label: "Outros serviços",
    serviceCategory: "Outros Serviços Elétricos",
    clientType: "pessoa_fisica",
  },
];

/**
 * Normaliza o número configurado via variável de ambiente.
 * Nunca inventa um número caso não esteja configurado.
 */
export function normalizeWhatsAppNumber(
  raw: string | null | undefined
): string | null {
  const digits = raw?.replace(/\D/g, "") ?? "";
  if (digits.length < 10 || digits.length > 15) {
    return null;
  }
  return digits;
}

export function buildWhatsAppLink(options?: {
  digits?: string | null;
  origin?: WhatsAppOrigin;
  customMessage?: string;
}): {
  href: string;
  isExternal: boolean;
  isConfigured: boolean;
  message: string;
} {
  const origin = options?.origin ?? "geral";
  const message = options?.customMessage ?? whatsappMessagesByOrigin[origin];
  const digits = normalizeWhatsAppNumber(
    options?.digits !== undefined
      ? options.digits
      : process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  );

  if (digits) {
    return {
      href: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
      isExternal: true,
      isConfigured: true,
      message,
    };
  }

  const matchedOrigin = whatsappOriginOptions.find(
    (item) => item.origin === origin
  );
  const params = new URLSearchParams({ origem: origin });
  if (matchedOrigin) {
    params.set("perfil", matchedOrigin.clientType);
  } else if (origin === "empresarial") {
    params.set("perfil", "pessoa_juridica");
  }

  return {
    href: `/contato?${params.toString()}`,
    isExternal: false,
    isConfigured: false,
    message,
  };
}
