import React from "react";
import Image from "next/image";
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
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Foto real de Roberto Gomes em campo */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-navy/15 bg-navy-dark shadow-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={siteConfig.robertoPhotos.panelField.src}
                  alt={siteConfig.robertoPhotos.panelField.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-navy-deep/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    {siteConfig.experienceYears} anos de atuação
                  </span>
                  <p className="mt-2 font-display text-xl font-bold">
                    {siteConfig.ownerName}
                  </p>
                  <p className="text-xs text-slate-200">
                    Responsável pela {siteConfig.brandName}
                  </p>
                </div>
              </div>
            </figure>
          </div>

          {/* Apresentação objetiva */}
          <div className="lg:col-span-7">
            <SectionHeader
              kicker="Sobre a Alves Elétrica"
              title={aboutContent.headline}
              description={aboutContent.intro}
            />

            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>{aboutContent.paragraphs[1]}</p>
            </div>

            <dl className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border-subtle bg-surface-soft p-4">
                <UserCheck
                  className="h-5 w-5 text-navy"
                  aria-hidden="true"
                />
                <dt className="mt-2.5 font-display text-sm font-bold text-navy-dark">
                  Contato Direto
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Alinhamento técnico feito diretamente com {siteConfig.ownerName}.
                </dd>
              </div>

              <div className="rounded-lg border border-border-subtle bg-surface-soft p-4">
                <Award className="h-5 w-5 text-navy" aria-hidden="true" />
                <dt className="mt-2.5 font-display text-sm font-bold text-navy-dark">
                  Vivência de Campo
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Duas décadas de atuação prática em serviços elétricos.
                </dd>
              </div>

              <div className="rounded-lg border border-border-subtle bg-surface-soft p-4">
                <ShieldCheck
                  className="h-5 w-5 text-navy"
                  aria-hidden="true"
                />
                <dt className="mt-2.5 font-display text-sm font-bold text-navy-dark">
                  Escopo Transparente
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Condições, prazos e garantia alinhados antes da execução.
                </dd>
              </div>
            </dl>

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
