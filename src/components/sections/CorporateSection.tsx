import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  corporateEngagementModels,
  corporateSegments,
} from "@/content/corporate";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";

export function CorporateSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-16 text-white sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-accent/6 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda: texto e modelos de atendimento */}
          <div className="lg:col-span-7">
            <SectionHeader
              theme="dark"
              kicker="Atendimento Empresarial"
              title="Estrutura e postura profissional para demandas corporativas e industriais"
              description="Nosso foco principal está em atender empresas de médio e grande porte com seriedade técnica e transparência — mantendo também atendimento dedicado para pequenas empresas e clientes residenciais."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {corporateEngagementModels.map((model) => (
                <div
                  key={model.title}
                  className="rounded-xl border border-white/12 bg-navy/70 p-5 backdrop-blur-xs"
                >
                  <span className="inline-block rounded bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {model.tag}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {model.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/empresas" variant="primary" size="md">
                Conhecer atendimento empresarial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/contato?perfil=pessoa_juridica&origem=empresarial"
                variant="outline-light"
                size="md"
              >
                Solicitar atendimento empresarial
              </ButtonLink>
            </div>
          </div>

          {/* Coluna direita: fotografia ilustrativa corporativa */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-white/15 bg-navy-deep shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={siteConfig.illustrativeImages.corporate.src}
                  alt={siteConfig.illustrativeImages.corporate.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-3 bottom-3 rounded bg-navy-deep/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur-xs">
                  Imagem ilustrativa
                </span>
              </div>
              <figcaption className="border-t border-white/10 px-5 py-4 text-xs leading-relaxed text-slate-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Cada demanda corporativa — pontual ou contrato de manutenção
                    — passa por avaliação técnica prévia de escopo e viabilidade.
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Grade dos 8 segmentos atendidos */}
        <div className="mt-14 border-t border-white/12 pt-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Segmentos Atendidos
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {corporateSegments.map((segment) => (
              <div
                key={segment.id}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-accent/40 hover:bg-white/[0.08]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy text-accent">
                  <ServiceIcon name={segment.icon} className="h-4 w-4" />
                </div>
                <span className="text-sm font-semibold text-white">
                  {segment.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
