import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/contact-schema";
import { insertLeadInSupabase } from "@/lib/integrations/supabase";
import { sendLeadNotificationEmail } from "@/lib/integrations/resend";
import {
  buildSubmissionFingerprint,
  checkRateLimit,
  isAllowedOrigin,
  isDuplicateSubmission,
  isSuspiciousSpam,
  markSubmissionRecorded,
  MAX_PAYLOAD_BYTES,
} from "@/lib/security/contact-guard";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
};

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: { ...NO_STORE_HEADERS, ...extraHeaders },
  });
}

export async function POST(request: NextRequest) {
  try {
    // 1. Verificacao de origem e Sec-Fetch-Site (mitiga CSRF / envios cross-site)
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    const secFetchSite = request.headers.get("sec-fetch-site");
    if (!isAllowedOrigin(origin, host, secFetchSite)) {
      return jsonResponse(
        {
          ok: false,
          message: "Origem da requisição não autorizada.",
        },
        403
      );
    }

    // 2. Verificacao de Content-Type
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        {
          ok: false,
          message: "Formato de requisição inválido.",
        },
        415
      );
    }

    // 3. Limite de tamanho do corpo (anti-abuso)
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return jsonResponse(
        {
          ok: false,
          message: "O conteúdo enviado excede o tamanho máximo permitido.",
        },
        413
      );
    }

    // 4. Rate limiting por IP
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "local";

    const rate = checkRateLimit(ip);
    if (rate.limited) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente ou utilize o WhatsApp.",
        },
        429,
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    // 5. Parse JSON seguro
    let rawBody: unknown;
    try {
      rawBody = JSON.parse(rawText);
    } catch {
      return jsonResponse(
        {
          ok: false,
          message: "Não foi possível ler os dados enviados.",
        },
        400
      );
    }

    // 6. Validacao server-side rigorosa com Zod
    const parsed = contactFormSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }

      return jsonResponse(
        {
          ok: false,
          message: "Alguns campos precisam de revisão antes do envio.",
          fieldErrors,
        },
        400
      );
    }

    const data = parsed.data;

    // 7. Protecao anti-spam (honeypot + tempo minimo humano) — nunca simula sucesso
    if (
      isSuspiciousSpam({
        website: data.website,
        formStartedAt: data.formStartedAt,
      })
    ) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Não foi possível validar o envio de segurança. Aguarde alguns segundos e tente novamente.",
        },
        400
      );
    }

    // 8. Bloqueio de envios duplicados no servidor
    const fingerprint = buildSubmissionFingerprint({
      email: data.email,
      telefone: data.telefone,
      descricao: data.descricao,
      idempotencyKey: data.idempotencyKey,
    });

    if (isDuplicateSubmission(fingerprint)) {
      return jsonResponse(
        {
          ok: false,
          message:
            "Já recebemos esta mesma solicitação recentemente. Evitamos o reenvio duplicado para proteger seu atendimento.",
        },
        409
      );
    }

    // 9. Execucao real das integracoes configuradas (Supabase e/ou Resend)
    const [supabaseResult, resendResult] = await Promise.all([
      insertLeadInSupabase(data),
      sendLeadNotificationEmail(data),
    ]);

    const anyConfigured = supabaseResult.configured || resendResult.configured;
    const anySucceeded = supabaseResult.ok || resendResult.ok;

    // REGRA CRITICA: nunca simular envio bem-sucedido quando nenhum canal real concluiu
    if (!anyConfigured) {
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_NOT_CONFIGURED",
          message:
            "O envio eletrônico de orçamentos ainda não está ativo no servidor porque os canais oficiais (e-mail comercial / banco de leads) ainda não foram configurados. Seus dados não foram armazenados.",
        },
        503
      );
    }

    if (!anySucceeded) {
      return jsonResponse(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "Houve uma instabilidade temporária ao registrar sua solicitação. Por favor, tente novamente em instantes ou fale conosco pelo WhatsApp.",
        },
        502
      );
    }

    // Marca como gravado apenas apos sucesso real de ao menos um canal
    markSubmissionRecorded(fingerprint);

    return jsonResponse(
      {
        ok: true,
        savedToDatabase: supabaseResult.ok,
        emailSent: resendResult.ok,
        message:
          "Solicitação registrada com sucesso! Roberto Gomes analisará sua demanda e retornará o contato em breve.",
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        message:
          "Erro inesperado ao processar sua solicitação. Tente novamente em instantes.",
      },
      500
    );
  }
}

export async function GET() {
  return jsonResponse(
    {
      ok: false,
      message: "Método não permitido.",
    },
    405,
    { Allow: "POST" }
  );
}
