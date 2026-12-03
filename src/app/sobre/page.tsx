import React from "react";
import Image from "next/image";
import { Award, CheckCircle2, ShieldCheck, UserCheck } from "lucide-react";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Sobre a Alves Elétrica — 20 Anos de Experiência em Serviços Elétricos",
  description: withConfirmedRegion(
    "Conheça Roberto Gomes e a trajetória de 20 anos de experiência profissional em instalações e manutenção elétrica que fundamenta a Alves Elétrica."
  ),
  path: "/sobre",
  keywords: [
    "eletricista profissional",
    "Alves Elétrica",
    "Roberto Gomes serviços elétricos",
    "experiência em instalações elétricas",
  ],
});

export default function SobrePage() {
  return (
    <>
      <PageHero
        kicker="Sobre a Alves Elétrica"
        title="Experiência real em campo e postura profissional para o mercado corporativo"
        description="Conheça a trajetória de Roberto Gomes e os princípios de compromisso, qualidade e transparência que fundamentam a Alves Elétrica."
        breadcrumbLabel="Sobre"
        breadcrumbPath="/sobre"
      />

      {/* Historia e apresentacao */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeader
                kicker="História e Experiência"
                title={aboutContent.headline}
              />

              <p className="mt-6 text-lg font-medium leading-relaxed text-navy-dark">
                {aboutContent.intro}
              </p>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                {aboutContent.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-accent/30 bg-navy-dark p-7 text-white shadow-lg sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Apresentação Profissional
                </span>

                <dl className="mt-6 space-y-5 divide-y divide-white/10">
                  <div className="flex items-start gap-3.5 pt-1">
                    <UserCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Responsável
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-bold text-white">
                        {siteConfig.ownerName}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-5">
                    <Award
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Trajetória
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-slate-200">
                        {siteConfig.experienceYears} anos de experiência
                        profissional atuando de forma autônoma em serviços
                        elétricos.
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Posicionamento
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-slate-200">
                        Foco principal em empresas de médio e grande porte, com
                        atendimento também a pequenas empresas e clientes
                        residenciais.
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-5">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Garantia
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-slate-200">
                        Definida com clareza conforme as condições específicas
                        de cada serviço contratado.
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <figure className="overflow-hidden rounded-2xl border border-navy/15 bg-navy-dark shadow-md">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={siteConfig.robertoPhotos.panelField.src}
                      alt={siteConfig.robertoPhotos.panelField.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-snug text-slate-300">
                    Roberto Gomes em campo junto a painel elétrico.
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-2xl border border-navy/15 bg-navy-dark shadow-md">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={siteConfig.robertoPhotos.platformField.src}
                      alt={siteConfig.robertoPhotos.platformField.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-snug text-slate-300">
                    Atuação técnica em estrutura de galpão.
                  </figcaption>
                </figure>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Pilares e valores */}
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Princípios de Atuação"
            title="Os valores que orientam cada projeto elétrico"
            description="Mais do que executar serviços, buscamos entregar previsibilidade, organização e relações profissionais duradouras."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.pillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Quer conversar diretamente sobre sua demanda elétrica?"
        description="Entre em contato para apresentar seu projeto ou necessidade e receber um atendimento transparente com Roberto Gomes."
        sourceContext="Sobre"
      />
    </>
  );
}
