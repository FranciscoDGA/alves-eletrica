import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import {
  corporateEngagementModels,
  corporateSegments,
} from "@/content/corporate";
import { attendanceSteps } from "@/content/services";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Serviços Elétricos para Empresas, Indústrias e Galpões",
  description: withConfirmedRegion(
    "Manutenção elétrica empresarial, eletricista industrial, instalações elétricas comerciais e para galpões, condomínios, prédios, construtoras e contêineres. Serviços pontuais e contratos sob avaliação."
  ),
  path: "/empresas",
  keywords: [
    "serviços elétricos para empresas",
    "manutenção elétrica empresarial",
    "eletricista industrial",
    "instalações elétricas comerciais",
    "instalações elétricas para galpões",
  ],
});

export default function EmpresasPage() {
  return (
    <>
      <PageHero
        kicker="Atendimento Empresarial"
        title="Parceiro técnico para gestores, engenheiros, construtoras e responsáveis por manutenção"
        description="Posicionamento direcionado a empresas de médio e grande porte que exigem seriedade, clareza técnica e compromisso no atendimento de demandas pontuais e contratos de manutenção."
        breadcrumbLabel="Empresas"
        breadcrumbPath="/empresas"
      />

      {/* Visao comercial B2B + imagem ilustrativa */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeader
                kicker="Posicionamento Corporativo"
                title="Atendimento direto com experiência de campo e transparência de escopo"
                description="Sabemos que ambientes corporativos e industriais precisam de decisões técnicas claras e compromissos realistas. Na Alves Elétrica, cada demanda empresarial é analisada diretamente por Roberto Gomes antes da formalização da proposta."
              />

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <span>
                    Comunicação objetiva com gestores prediais, equipes de
                    engenharia, síndicos e responsáveis por manutenção.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <span>
                    Avaliação honesta de prazos, requisitos e viabilidade
                    operacional antes de qualquer compromisso.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <span>
                    20 anos de experiência prática em campo aplicados com foco
                    em segurança, organização e garantia conforme contrato.
                  </span>
                </li>
              </ul>

              <div className="mt-8">
                <ButtonLink
                  href="/contato?perfil=pessoa_juridica&origem=empresarial"
                  variant="primary"
                  size="lg"
                >
                  Solicitar atendimento corporativo
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <figure className="overflow-hidden rounded-2xl border border-border-subtle bg-navy-dark shadow-lg sm:col-span-7">
                  <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:h-[340px]">
                    <Image
                      src={siteConfig.illustrativeImages.corporate.src}
                      alt={siteConfig.illustrativeImages.corporate.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 28vw"
                      className="object-cover"
                    />
                    <span className="absolute right-3 bottom-3 rounded bg-navy-deep/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-xs">
                      Imagem ilustrativa
                    </span>
                  </div>
                </figure>

                <figure className="overflow-hidden rounded-2xl border border-border-subtle bg-navy-dark shadow-lg sm:col-span-5">
                  <div className="relative aspect-[3/4] w-full sm:aspect-auto sm:h-[340px]">
                    <Image
                      src={siteConfig.robertoPhotos.warehouseField.src}
                      alt={siteConfig.robertoPhotos.warehouseField.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 20vw"
                      className="object-cover object-bottom"
                    />
                    <span className="absolute right-3 bottom-3 rounded bg-navy-deep/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur-xs">
                      Atuação em campo
                    </span>
                  </div>
                </figure>
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                À esquerda: imagem ilustrativa de infraestrutura elétrica
                corporativa. À direita: registro real de atuação profissional em
                campo de Roberto Gomes em ambiente de galpão.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Modelos de atuacao: pontual vs contratos */}
      <section className="border-b border-border-subtle bg-navy-dark py-16 text-white sm:py-20">
        <Container>
          <SectionHeader
            theme="dark"
            kicker="Modalidades de Atendimento"
            title="Flexibilidade para demandas pontuais e contratos de manutenção"
            description="Avaliamos cada solicitação com transparência quanto à compatibilidade técnica e capacidade de atendimento."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {corporateEngagementModels.map((model) => (
              <article
                key={model.title}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-navy/75 p-7 sm:p-8"
              >
                <div>
                  <span className="inline-block rounded bg-accent/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {model.tag}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {model.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                    {model.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <ClipboardCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <ButtonLink
                    href={`/contato?perfil=pessoa_juridica&servico=${encodeURIComponent(model.title)}`}
                    variant="outline-light"
                    size="sm"
                  >
                    Solicitar análise para esta modalidade
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Os 8 segmentos detalhados */}
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Ambientes Corporativos"
            title="Segmentos que atendemos"
            description="Soluções elétricas alinhadas às necessidades operacionais de diferentes estruturas comerciais, prediais e industriais."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {corporateSegments.map((segment) => (
              <article
                key={segment.id}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs transition-colors hover:border-navy/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-dark text-accent">
                  <ServiceIcon name={segment.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-dark">
                  {segment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {segment.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Fluxo de avaliacao */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Fluxo Comercial e Técnico"
            title="Etapas para contratar a Alves Elétrica"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {attendanceSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-border-subtle bg-surface-soft p-6"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-navy">
                  Etapa {step.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-navy-dark">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Sua empresa precisa de um orçamento elétrico técnico e objetivo?"
        description="Envie os detalhes do ambiente e do escopo desejado para avaliarmos o melhor encaminhamento."
        sourceContext="Empresas"
      />
    </>
  );
}
