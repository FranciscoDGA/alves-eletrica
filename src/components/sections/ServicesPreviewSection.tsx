import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceCategories } from "@/content/services";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";

const illustrativeVisualStrip = [
  {
    src: siteConfig.illustrativeImages.industrialPanel.src,
    alt: siteConfig.illustrativeImages.industrialPanel.alt,
    label: "Ambientes Industriais e Galpões",
  },
  {
    src: siteConfig.illustrativeImages.commercialPanel.src,
    alt: siteConfig.illustrativeImages.commercialPanel.alt,
    label: "Empresas e Ambientes Comerciais",
  },
  {
    src: siteConfig.illustrativeImages.automationPanel.src,
    alt: siteConfig.illustrativeImages.automationPanel.alt,
    label: "Manutenção e Painéis Elétricos",
  },
] as const;

const categoryShortBadge: Record<string, string> = {
  "industrial-galpoes": "Industrial",
  "comercial-corporativo": "Corporativo",
  "condominios-predios": "Predial",
  conteineres: "Modular",
  "manutencao-avaliacao": "Manutenção",
  residencial: "Residencial",
};

export function ServicesPreviewSection() {
  return (
    <section className="relative border-b border-border-subtle bg-surface py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-70"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            kicker="Serviços Elétricos"
            title="Categorias de atuação estruturadas para cada ambiente"
            description="Atendemos demandas elétricas corporativas, industriais, comerciais e residenciais com avaliação técnica prévia e escopo alinhado antes de cada execução."
          />

          <div className="shrink-0">
            <ButtonLink href="/servicos" variant="navy" size="md">
              Ver todas as categorias
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        {/* Faixa visual ilustrativa com imagens selecionadas */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {illustrativeVisualStrip.map((photo) => (
            <figure
              key={photo.label}
              className="group overflow-hidden rounded-xl border-2 border-navy/15 bg-navy-dark shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="scale-[1.04] object-cover transition-transform duration-300 group-hover:scale-[1.08]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3 rounded bg-navy-deep/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-xs">
                  Ilustrativa
                </span>
                <figcaption className="absolute inset-x-4 bottom-3 flex items-center gap-2">
                  <span className="h-4 w-1 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-white">
                    {photo.label}
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        {/* Cards de categorias editaveis */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col justify-between rounded-xl border border-navy/15 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-dark text-accent shadow-xs">
                    <ServiceIcon name={category.icon} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-navy/15 bg-navy-dark px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                    {categoryShortBadge[category.id] ?? "Elétrica"}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-navy-dark">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {category.shortDescription}
                </p>

                {category.confirmedHighlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-ink">
                    {category.confirmedHighlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="text-xs font-medium text-ink-muted">
                  {category.audience}
                </span>
                <Link
                  href={`/servicos#${category.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-navy-dark"
                >
                  Detalhes
                  <ArrowRight
                    className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
