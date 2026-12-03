"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, FolderKanban } from "lucide-react";
import { portfolioSegments, realProjects } from "@/content/portfolio";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

interface ProjectsSectionProps {
  mode?: "preview" | "full";
}

export function ProjectsSection({ mode = "preview" }: ProjectsSectionProps) {
  const [selectedSegment, setSelectedSegment] = useState<string>("Todos");

  const hasProjects = realProjects.length > 0;

  // Na página inicial, oculta a seção enquanto não houver projetos reais publicados
  if (mode === "preview" && !hasProjects) {
    return null;
  }

  const filteredProjects =
    selectedSegment === "Todos"
      ? realProjects
      : realProjects.filter((project) => project.segment === selectedSegment);

  const visibleProjects =
    mode === "preview" ? filteredProjects.slice(0, 3) : filteredProjects;

  return (
    <section
      className={`border-b border-border-subtle ${
        mode === "preview"
          ? "bg-surface py-16 sm:py-20 lg:py-24"
          : "bg-white py-14 sm:py-20"
      }`}
    >
      <Container>
        {hasProjects ? (
          <>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                kicker="Projetos Realizados"
                title="Registros reais de serviços executados"
                description="Trabalhos documentados com autorização dos clientes atendidos pela Alves Elétrica."
              />

              {mode === "preview" && (
                <div className="shrink-0">
                  <ButtonLink href="/projetos" variant="outline-dark" size="md">
                    Ver todos os projetos
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              )}
            </div>

            {mode === "full" && (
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
                        {[project.location, project.year]
                          .filter(Boolean)
                          .join(" • ")}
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
          </>
        ) : (
          /* Aviso conciso e discreto na página /projetos sem blocos vazios que pareçam inacabados */
          <div className="mx-auto max-w-3xl rounded-2xl border border-border-subtle bg-surface-soft p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-dark text-accent">
                <FolderKanban className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-navy-dark sm:text-2xl">
                  Portfólio em atualização
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Publicamos nesta página apenas registros reais e autorizados
                  de serviços executados pela Alves Elétrica, sem utilizar
                  imagens ilustrativas como se fossem obras concluídas. Novos
                  projetos serão incorporados assim que a catalogação for
                  finalizada.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/contato" variant="navy" size="md">
                    Solicitar orçamento
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/servicos" variant="outline-dark" size="md">
                    Ver categorias de serviços
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
