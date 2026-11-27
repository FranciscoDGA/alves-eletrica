import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { attendanceSteps, serviceCategories } from "@/content/services";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { buildServicesJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Serviços Elétricos — Instalações e Manutenção Industrial, Comercial e Residencial",
  description: withConfirmedRegion(
    "Conheça as categorias de serviços elétricos da Alves Elétrica: instalações elétricas comerciais, industriais, para galpões, condomínios, contêineres, manutenção elétrica e atendimento residencial."
  ),
  path: "/servicos",
  keywords: [
    "serviços elétricos",
    "instalações elétricas",
    "manutenção elétrica",
    "instalações elétricas comerciais",
    "instalações elétricas para galpões",
    "eletricista industrial",
  ],
});

export default function ServicosPage() {
  const servicesJsonLd = buildServicesJsonLd(serviceCategories);

  return (
    <>
      <JsonLd data={servicesJsonLd} />

      <PageHero
        kicker="Serviços"
        title="Categorias de atuação organizadas para atender cada perfil de ambiente"
        description="Estruturamos nossas frentes de trabalho para empresas de médio e grande porte, pequenos comércios, condomínios e clientes residenciais, sempre com avaliação técnica prévia."
        breadcrumbLabel="Serviços"
        breadcrumbPath="/servicos"
      />

      {/* Lista completa de categorias */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Especialidades por Ambiente"
            title="Soluções elétricas sob avaliação técnica"
            description="Cada demanda possui características próprias de carga, segurança e operação. Por isso, o escopo detalhado é sempre validado antes da apresentação da proposta."
          />

          <div className="mt-12 space-y-6">
            {serviceCategories.map((category, index) => (
              <article
                id={category.slug}
                key={category.id}
                className="scroll-mt-24 rounded-2xl border border-border-subtle bg-surface-soft p-6 transition-colors hover:border-navy/35 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-dark text-accent">
                        <ServiceIcon name={category.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                          Categoria 0{index + 1} • {category.audience}
                        </span>
                        <h2 className="font-display text-xl font-bold text-navy-dark sm:text-2xl">
                          {category.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-ink-muted">
                      {category.detailedDescription}
                    </p>

                    {category.confirmedHighlights.length > 0 ? (
                      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {category.confirmedHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-ink"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-navy/12 bg-white px-4 py-3 text-xs leading-relaxed text-ink-muted">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                          aria-hidden="true"
                        />
                        <span>{category.pendingNote}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                    <ButtonLink
                      href={`/contato?servico=${encodeURIComponent(category.title)}`}
                      variant="navy"
                      size="md"
                      className="w-full lg:w-auto"
                    >
                      Solicitar orçamento
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Como funciona o atendimento */}
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Processo de Trabalho"
            title="Como conduzimos cada solicitação"
            description="Do primeiro contato à entrega final, o atendimento segue etapas objetivas para garantir clareza técnica e previsibilidade."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {attendanceSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border-subtle bg-white p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy-dark font-mono text-sm font-bold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-subtle bg-white px-6 py-4 text-sm">
            <p className="text-ink-muted">
              Representa uma empresa, indústria, construtora ou galpão? Veja
              nossa página dedicada ao{" "}
              <Link
                href="/empresas"
                className="font-semibold text-navy underline hover:text-navy-dark"
              >
                atendimento empresarial e contratos de manutenção
              </Link>{" "}
              ou explore nossos{" "}
              <Link
                href="/conteudos"
                className="font-semibold text-navy underline hover:text-navy-dark"
              >
                conteúdos técnicos
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Não encontrou o detalhamento exato da sua demanda?"
        description="Envie uma descrição da sua necessidade elétrica e alinharemos diretamente a viabilidade técnica e o orçamento."
        sourceContext="Serviços"
      />
    </>
  );
}
