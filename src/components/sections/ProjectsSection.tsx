"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Camera, FolderKanban, ShieldCheck } from "lucide-react";
import { portfolioSegments, realProjects } from "@/content/portfolio";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

interface ProjectsSectionProps {
  mode?: "preview" | "full";
}

const preparedGallerySlots = [
  {
    code: "PRJ-01",
    segment: "Industrial & Galpões",
    description: "Espaço reservado para registros fotográficos reais de serviços em ambientes industriais e galpões.",
  },
  {
    code: "PRJ-02",
    segment: "Comercial & Corporativo",
    description: "Espaço reservado para projetos reais executados em empresas, escritórios e espaços comerciais.",
  },
  {
    code: "PRJ-03",
    segment: "Condomínios, Contêineres & Residencial",
    description: "Espaço reservado para registros autorizados de serviços prediais, modulares e residenciais.",
  },
] as const;

export function ProjectsSection({ mode = "preview" }: ProjectsSectionProps) {
  const [selectedSegment, setSelectedSegment] = useState<string>("Todos");

  const filteredProjects =
    selectedSegment === "Todos"
      ? realProjects
      : realProjects.filter((project) => project.segment === selectedSegment);

  const visibleProjects =
    mode === "preview" ? filteredProjects.slice(0, 3) : filteredProjects;

  const hasProjects = realProjects.length > 0;

  return (
    <section
      className={`border-b border-border-subtle ${
        mode === "preview" ? "bg-surface py-16 sm:py-20 lg:py-24" : "bg-white py-14 sm:py-20"
      }`}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            kicker="Projetos Realizados"
            title="Portfólio reservado exclusivamente para trabalhos reais"
            description="Prezamos pela total transparência: esta galeria exibe apenas fotografias reais e autorizadas de serviços executados pela Alves Elétrica, sem uso de imagens genéricas como se fossem obras próprias."
          />

          {mode === "preview" && (
            <div className="shrink-0">
              <ButtonLink href="/projetos" variant="outline-dark" size="md">
                Ver página de projetos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          )}
        </div>

        {/* Filtros por segmento quando modo completo e houver projetos reais */}
        {mode === "full" && hasProjects && (
          <div
            role="tablist"
            aria-label="Filtrar projetos por segmento"
            className="mt-8 flex flex-wrap gap-2"
          >
            {portfolioSegments.map((segment) => {
              const active = selectedSegment === segment;
              return (
                <button
                  key={segment}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSegment(segment)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-navy text-white"
                      : "border border-border-subtle bg-surface-soft text-ink-muted hover:border-navy/40 hover:text-navy"
                  }`}
                >
                  {segment}
                </button>
              );
            })}
          </div>
        )}

        {/* Estado populado com fotografias reais */}
        {hasProjects ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full bg-navy-dark">
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded bg-navy-dark/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                    {project.segment}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy-dark">
                    {project.title}
                  </h3>
                  {(project.location || project.year) && (
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {[project.location, project.year].filter(Boolean).join(" • ")}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                  {project.scope.length > 0 && (
                    <ul className="mt-4 space-y-1 border-t border-border-subtle pt-3 text-xs text-ink">
                      {project.scope.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Estrutura editorial preparada para receber fotos reais sem inventar obras */
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {preparedGallerySlots.map((slot) => (
                <div
                  key={slot.code}
                  className="flex flex-col justify-between rounded-xl border border-dashed border-navy/25 bg-white p-6"
                >
                  <div>
                    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-lg border border-border-subtle bg-surface-soft px-4 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/8 text-navy">
                        <Camera className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-navy">
                        {slot.code} • Acervo Real
                      </span>
                      <span className="mt-1 text-xs text-ink-muted">
                        Aguardando fotografias autorizadas
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-base font-bold text-navy-dark">
                      {slot.segment}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {slot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-navy/15 bg-navy-dark px-6 py-5 text-white sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <FolderKanban
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Galeria em catalogação com registros reais de campo
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Os registros fotográficos dos serviços estão sendo reunidos e
                    padronizados para publicação. Para conversar sobre sua demanda
                    técnica, fale diretamente com Roberto Gomes.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <ShieldCheck
                  className="hidden h-4 w-4 text-accent sm:block"
                  aria-hidden="true"
                />
                <ButtonLink href="/contato" variant="primary" size="sm">
                  Solicitar orçamento
                </ButtonLink>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
