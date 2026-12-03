import test from "node:test";
import assert from "node:assert/strict";
import { contactFormSchema } from "../src/lib/contact-schema.ts";
import {
  buildWhatsAppLink,
  normalizeWhatsAppNumber,
  whatsappMessagesByOrigin,
} from "../src/config/whatsapp.ts";
import { getWhatsAppHref, siteConfig } from "../src/config/site.ts";
import {
  buildSubmissionFingerprint,
  checkRateLimit,
  isAllowedOrigin,
  isDuplicateSubmission,
  isSuspiciousSpam,
  markSubmissionRecorded,
} from "../src/lib/security/contact-guard.ts";

const validPayload = {
  nome: "Carlos Andrade",
  empresa: "Indústria Exemplo Ltda",
  telefone: "(11) 98765-4321",
  email: "carlos@empresa.com.br",
  cidade: "Campinas - SP",
  tipo_cliente: "pessoa_juridica" as const,
  categoria_servico: "Orçamento Industrial / Galpões" as const,
  descricao:
    "Precisamos de avaliação técnica elétrica para adequação de área produtiva em galpão.",
  prazo_desejado: "Esta semana" as const,
  consentimento_lgpd: true as const,
  website: "",
  formStartedAt: Date.now() - 5000,
  idempotencyKey: "req-test-12345678",
};

test("Schema de orçamento aceita payload completo e válido", () => {
  const result = contactFormSchema.safeParse(validPayload);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.email, "carlos@empresa.com.br");
    assert.equal(result.data.tipo_cliente, "pessoa_juridica");
  }
});

test("Schema de orçamento aceita pessoa física sem nome da empresa", () => {
  const result = contactFormSchema.safeParse({
    ...validPayload,
    empresa: "",
    tipo_cliente: "pessoa_fisica",
    categoria_servico: "Orçamento Residencial",
  });
  assert.equal(result.success, true);
});

test("Schema rejeita ausência de consentimento LGPD, telefone curto e campos inválidos", () => {
  const result = contactFormSchema.safeParse({
    ...validPayload,
    nome: "A",
    telefone: "12345",
    email: "email-invalido",
    descricao: "Curto",
    consentimento_lgpd: false,
  });

  assert.equal(result.success, false);
  if (!result.success) {
    const paths = new Set(result.error.issues.map((i) => i.path[0]));
    assert.ok(paths.has("nome"));
    assert.ok(paths.has("telefone"));
    assert.ok(paths.has("email"));
    assert.ok(paths.has("descricao"));
    assert.ok(paths.has("consentimento_lgpd"));
  }
});

test("WhatsApp nunca inventa número quando não configurado e gera fallback seguro", () => {
  assert.equal(normalizeWhatsAppNumber(""), null);
  assert.equal(normalizeWhatsAppNumber("12345"), null);

  const link = buildWhatsAppLink({ digits: null, origin: "industrial" });
  assert.equal(link.isConfigured, false);
  assert.equal(link.isExternal, false);
  assert.equal(link.href, "/contato?origem=industrial&perfil=pessoa_juridica");
  assert.equal(link.message, whatsappMessagesByOrigin.industrial);
});

test("WhatsApp gera URL wa.me com mensagens distintas por origem quando configurado", () => {
  const origins = [
    "residencial",
    "comercial",
    "industrial",
    "manutencao",
    "outros",
  ] as const;

  const seenMessages = new Set<string>();
  for (const origin of origins) {
    const link = buildWhatsAppLink({
      digits: "+55 (11) 90000-0000",
      origin,
    });
    assert.equal(link.isConfigured, true);
    assert.equal(link.isExternal, true);
    assert.ok(link.href.startsWith("https://wa.me/5511900000000?text="));
    seenMessages.add(link.message);
  }
  assert.equal(seenMessages.size, 5);
});

test("WhatsApp oficial de Roberto Gomes (+55 94 8419-6062) abre conversa direta com mensagem contextual", () => {
  assert.equal(siteConfig.contact.whatsappDigits, "559484196062");
  assert.equal(siteConfig.contact.hasWhatsApp, true);
  const industrialLink = getWhatsAppHref("industrial");
  assert.equal(industrialLink.isConfigured, true);
  assert.equal(industrialLink.isExternal, true);
  assert.ok(
    industrialLink.href.startsWith("https://wa.me/559484196062?text=")
  );
  assert.ok(
    decodeURIComponent(industrialLink.href).includes("orçamento industrial")
  );
});

test("Anti-spam detecta honeypot preenchido e envio instantâneo", () => {
  assert.equal(isSuspiciousSpam({ website: "https://spam.example" }), true);
  assert.equal(
    isSuspiciousSpam({ website: "", formStartedAt: 10_000, now: 10_500 }),
    true
  );
  assert.equal(
    isSuspiciousSpam({ website: "", formStartedAt: 10_000, now: 15_000 }),
    false
  );
});

test("Proteção de duplicidade bloqueia reenvio idêntico na janela de tempo", () => {
  const fp = buildSubmissionFingerprint({
    email: validPayload.email,
    telefone: validPayload.telefone,
    descricao: validPayload.descricao,
    idempotencyKey: "idem-unique-99999",
  });

  assert.equal(isDuplicateSubmission(fp, 1_000_000), false);
  markSubmissionRecorded(fp, 1_000_000);
  assert.equal(isDuplicateSubmission(fp, 1_005_000), true);
  assert.equal(isDuplicateSubmission(fp, 1_700_000), false);
});

test("Rate limit bloqueia acima de 5 requisições na mesma janela", () => {
  const testIp = "198.51.100.42";
  const baseTime = 2_000_000;
  for (let i = 0; i < 5; i++) {
    const res = checkRateLimit(testIp, baseTime + i * 1000);
    assert.equal(res.limited, false);
  }
  const sixth = checkRateLimit(testIp, baseTime + 6000);
  assert.equal(sixth.limited, true);
  assert.ok(sixth.retryAfterSeconds > 0);
});

test("Validação de origem rejeita host divergente, Sec-Fetch-Site cross-site e aceita mesmo host", () => {
  assert.equal(
    isAllowedOrigin("https://alveseletrica.com.br", "alveseletrica.com.br", "same-origin"),
    true
  );
  assert.equal(
    isAllowedOrigin("https://evil.example", "alveseletrica.com.br", "cross-site"),
    false
  );
  assert.equal(isAllowedOrigin(null, "alveseletrica.com.br", "cross-site"), false);
  assert.equal(isAllowedOrigin("not-a-url", "alveseletrica.com.br"), false);
});
