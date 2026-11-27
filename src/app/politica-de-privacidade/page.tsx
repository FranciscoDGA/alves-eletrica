import React from "react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";

export const metadata = buildPageMetadata({
  title: "Política de Privacidade",
  description:
    "Informações sobre o tratamento de dados enviados nos formulários de contato e orçamento da Alves Elétrica.",
  path: "/politica-de-privacidade",
});

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <PageHero
        kicker="Privacidade e LGPD"
        title="Política de Privacidade"
        description="Transparência sobre como utilizamos os dados fornecidos voluntariamente nos formulários de orçamento da Alves Elétrica."
        breadcrumbLabel="Política de Privacidade"
        breadcrumbPath="/politica-de-privacidade"
      />

      <section className="bg-white py-14 sm:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 text-sm leading-relaxed text-ink-muted sm:text-base">
            <div>
              <h2 className="font-display text-xl font-bold text-navy-dark">
                1. Finalidade da coleta de dados
              </h2>
              <p className="mt-3">
                Os dados informados no formulário de orçamento da{" "}
                <strong className="text-ink">{siteConfig.brandName}</strong>{" "}
                (nome completo, empresa quando informada, telefone/WhatsApp,
                e-mail, cidade, tipo de cliente, categoria do serviço, prazo
                desejado e descrição da necessidade) são coletados com base no
                princípio da necessidade e utilizados exclusivamente para
                responder à sua solicitação, realizar alinhamento técnico e
                elaborar orçamentos de serviços elétricos. Não coletamos dados
                sensíveis ou informações desnecessárias.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-dark">
                2. Compartilhamento de informações
              </h2>
              <p className="mt-3">
                Não comercializamos, alugamos ou cedemos seus dados pessoais a
                terceiros para fins publicitários. Os dados podem transitar por
                provedores técnicos de infraestrutura (hospedagem, envio de
                e-mail ou banco de dados) estritamente necessários para a
                operação segura do atendimento.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-dark">
                3. Armazenamento e direitos do titular
              </h2>
              <p className="mt-3">
                Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei
                nº 13.709/2018), você pode solicitar a confirmação, correção ou
                exclusão dos seus dados de contato a qualquer momento por meio
                dos nossos canais oficiais de atendimento.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy-dark">
                4. Responsável pelo atendimento
              </h2>
              <p className="mt-3">
                Responsável:{" "}
                <strong className="text-ink">{siteConfig.ownerName}</strong> —{" "}
                {siteConfig.brandName}.
                {siteConfig.contact.email
                  ? ` E-mail de contato: ${siteConfig.contact.email}.`
                  : " Canal de e-mail oficial será informado nesta página assim que definido."}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
