import type { ContactFormInput } from "@/lib/contact-schema";

export interface IntegrationResult {
  configured: boolean;
  ok: boolean;
  reason?: string;
}

/**
 * Insere um lead validado na tabela `public.leads` do Supabase exclusivamente
 * no servidor usando `SUPABASE_SERVICE_ROLE_KEY` (nunca exposta ao cliente).
 */
export async function insertLeadInSupabase(
  data: ContactFormInput
): Promise<IntegrationResult> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    return { configured: false, ok: false };
  }

  if (!supabaseUrl.startsWith("https://")) {
    console.error("[Alves Elétrica] SUPABASE_URL inválida: exige HTTPS.");
    return {
      configured: true,
      ok: false,
      reason: "invalid_supabase_url",
    };
  }

  const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        nome: data.nome,
        empresa: data.empresa ? data.empresa : null,
        telefone: data.telefone,
        email: data.email,
        cidade: data.cidade,
        tipo_cliente: data.tipo_cliente,
        categoria_servico: data.categoria_servico,
        descricao: data.descricao,
        prazo_desejado: data.prazo_desejado,
        status: "novo",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(
        "[Alves Elétrica] Erro ao gravar lead no Supabase:",
        response.status
      );
      return {
        configured: true,
        ok: false,
        reason: `supabase_http_${response.status}`,
      };
    }

    return { configured: true, ok: true };
  } catch (error) {
    console.error("[Alves Elétrica] Falha de rede ao conectar no Supabase:", error);
    return {
      configured: true,
      ok: false,
      reason: "supabase_network_error",
    };
  }
}
