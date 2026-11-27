import { z } from "zod";

export const tipoClienteOptions = [
  {
    value: "pessoa_juridica",
    label: "Pessoa Jurídica (Empresa / Indústria / Condomínio)",
  },
  {
    value: "pessoa_fisica",
    label: "Pessoa Física (Residencial / Particular)",
  },
] as const;

export const categoriaServicoOptions = [
  "Orçamento Industrial / Galpões",
  "Orçamento Comercial / Corporativo",
  "Condomínios e Prédios",
  "Contêineres e Estruturas Modulares",
  "Contrato de Manutenção",
  "Orçamento Residencial",
  "Outros Serviços Elétricos",
] as const;

export const prazoDesejadoOptions = [
  "Urgente (o quanto antes)",
  "Esta semana",
  "Próximas 2 semanas",
  "Este mês",
  "Planejamento / Sem urgência",
] as const;

export const contactFormSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo.")
    .max(120, "O nome deve ter no máximo 120 caracteres."),
  empresa: z
    .string()
    .trim()
    .max(140, "O nome da empresa deve ter no máximo 140 caracteres.")
    .optional()
    .default(""),
  telefone: z
    .string()
    .trim()
    .min(10, "Informe um telefone ou WhatsApp válido com DDD.")
    .max(30, "Número de telefone muito longo.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Informe um telefone ou WhatsApp válido com DDD (10 a 15 dígitos)."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Informe um endereço de e-mail válido.")
    .max(160, "O e-mail deve ter no máximo 160 caracteres."),
  cidade: z
    .string()
    .trim()
    .min(2, "Informe a cidade do atendimento.")
    .max(100, "O nome da cidade deve ter no máximo 100 caracteres."),
  tipo_cliente: z.enum(["pessoa_fisica", "pessoa_juridica"], {
    required_error: "Selecione o tipo de cliente.",
  }),
  categoria_servico: z.enum(categoriaServicoOptions, {
    errorMap: () => ({ message: "Selecione uma categoria de serviço válida." }),
  }),
  descricao: z
    .string()
    .trim()
    .min(
      10,
      "Descreva brevemente sua necessidade (mínimo de 10 caracteres)."
    )
    .max(2500, "A descrição deve ter no máximo 2500 caracteres."),
  prazo_desejado: z.enum(prazoDesejadoOptions, {
    errorMap: () => ({
      message: "Selecione o prazo desejado para atendimento.",
    }),
  }),
  consentimento_lgpd: z.literal(true, {
    errorMap: () => ({
      message:
        "É necessário concordar com o aviso de privacidade para enviar sua solicitação.",
    }),
  }),
  /** Campo anti-spam invisível (honeypot — avaliado no servidor por isSuspiciousSpam) */
  website: z.string().max(200).optional().default(""),
  /** Timestamp de carregamento do formulário para mitigar bots instantâneos */
  formStartedAt: z.number().int().positive().optional(),
  /** Chave de idempotência para evitar envios duplicados */
  idempotencyKey: z.string().trim().min(8).max(80).optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
