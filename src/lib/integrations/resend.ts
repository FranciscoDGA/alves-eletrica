import type { ContactFormInput } from "@/lib/contact-schema";
import type { IntegrationResult } from "@/lib/integrations/supabase";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatClientType(value: ContactFormInput["tipo_cliente"]): string {
  return value === "pessoa_juridica" ? "Pessoa Jurídica" : "Pessoa Física";
}

/**
 * Envia notificação de novo orçamento via Resend exclusivamente no servidor.
 * Não inventa remetente/destinatário e não simula envio bem-sucedido.
 */
export async function sendLeadNotificationEmail(
  data: ContactFormInput
): Promise<IntegrationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    return { configured: false, ok: false };
  }

  const tipoLabel = formatClientType(data.tipo_cliente);
  const safeNameForSubject = data.nome.replace(/[\r\n]+/g, " ").trim();
  const subject = `[Alves Elétrica] Novo orçamento (${data.categoria_servico}) — ${safeNameForSubject}`;

  const textBody = [
    "NOVA SOLICITAÇÃO DE ORÇAMENTO — ALVES ELÉTRICA",
    "----------------------------------------------",
    `Tipo de cliente: ${tipoLabel}`,
    `Nome: ${data.nome}`,
    data.empresa ? `Empresa: ${data.empresa}` : null,
    `Telefone/WhatsApp: ${data.telefone}`,
    `E-mail: ${data.email}`,
    `Cidade: ${data.cidade}`,
    `Categoria do serviço: ${data.categoria_servico}`,
    `Prazo desejado: ${data.prazo_desejado}`,
    "",
    "Descrição da necessidade:",
    data.descricao,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #0B192C; max-width: 640px; margin: 0 auto; border: 1px solid #D5DEE8; border-radius: 8px; overflow: hidden;">
      <div style="background: #071A30; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #F5B323;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #F5B323; font-weight: bold;">ALVES ELÉTRICA • CAPTAÇÃO DE ORÇAMENTO</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">Nova solicitação de atendimento</h2>
      </div>
      <div style="padding: 24px; background: #FFFFFF; line-height: 1.6; font-size: 14px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 6px 0; color: #4A5B70; width: 170px;"><strong>Tipo de cliente:</strong></td><td style="padding: 6px 0;">${escapeHtml(tipoLabel)}</td></tr>
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Nome completo:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.nome)}</td></tr>
          ${data.empresa ? `<tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Empresa:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.empresa)}</td></tr>` : ""}
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Telefone/WhatsApp:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.telefone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>E-mail:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Cidade:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.cidade)}</td></tr>
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Categoria:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.categoria_servico)}</td></tr>
          <tr><td style="padding: 6px 0; color: #4A5B70;"><strong>Prazo desejado:</strong></td><td style="padding: 6px 0;">${escapeHtml(data.prazo_desejado)}</td></tr>
        </table>
        <hr style="border: none; border-top: 1px solid #E9EEF4; margin: 18px 0;" />
        <p style="margin: 0 0 8px; color: #102B4E; font-weight: bold;">Descrição da necessidade:</p>
        <p style="margin: 0; white-space: pre-wrap; background: #F5F7FA; padding: 14px; border-radius: 6px; border: 1px solid #E9EEF4;">${escapeHtml(data.descricao)}</p>
      </div>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        html: htmlBody,
        text: textBody,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(
        "[Alves Elétrica] Erro ao enviar notificação via Resend:",
        response.status
      );
      return {
        configured: true,
        ok: false,
        reason: `resend_http_${response.status}`,
      };
    }

    return { configured: true, ok: true };
  } catch (error) {
    console.error("[Alves Elétrica] Falha de rede ao enviar via Resend:", error);
    return {
      configured: true,
      ok: false,
      reason: "resend_network_error",
    };
  }
}
