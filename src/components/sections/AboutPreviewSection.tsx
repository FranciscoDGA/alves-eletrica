import React from "react";
import { ArrowRight, Award, ShieldCheck, UserCheck } from "lucide-react";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

export function AboutPreviewSection() {
  return (
    <section className="border-b border-border-subtle bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Card institucional de autoridade */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-navy/15 bg-navy-dark p-7 text-white shadow-lg sm:p-9">
              <div
                className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Profissional Responsável
                </span>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-extrabold text-accent sm:text-6xl">
                    {siteConfig.experienceYears}
                  </span>
                  <span className="font-display text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                    Anos de Experiência
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Atuação profissional autônoma em serviços elétricos, agora em
                  processo de estruturação empresarial sob a marca{" "}
                  <strong className="font-semibold text-white">
                    {siteConfig.brandName}
                  </strong>
                  .
                </p>

                <div className="mt-7 space-y-3 border-t border-white/12 pt-6 text-sm">
                  <div className="flex items-center gap-3">
                    <UserCheck
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-slate-100">
                      Conduzido por{" "}
                      <strong className="font-semibold text-white">
                        {siteConfig.ownerName}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-slate-100">
                      Atendimento direto, sem intermediários
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-slate-100">
                      Compromisso, qualidade e garantia contratada
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Narrativa sobre Roberto Gomes */}
          <div className="lg:col-span-7">
            <SectionHeader
              kicker="Sobre a Alves Elétrica"
              title={aboutContent.headline}
              description={aboutContent.intro}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>{aboutContent.paragraphs[0]}</p>
              <p>{aboutContent.paragraphs[1]}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutContent.pillars.slice(0, 2).map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-border-subtle bg-surface-soft p-4"
                >
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink href="/sobre" variant="outline-dark" size="md">
                Conhecer a trajetória completa
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
