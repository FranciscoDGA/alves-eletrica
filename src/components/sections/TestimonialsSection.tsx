import React from "react";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import { realTestimonials } from "@/content/testimonials";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

interface TestimonialsSectionProps {
  mode?: "preview" | "full";
}

export function TestimonialsSection({
  mode = "preview",
}: TestimonialsSectionProps) {
  const hasTestimonials = realTestimonials.length > 0;

  // Na página inicial, oculta a seção enquanto não houver depoimentos reais autorizados
  if (mode === "preview" && !hasTestimonials) {
    return null;
  }

  const visibleTestimonials =
    mode === "preview" ? realTestimonials.slice(0, 3) : realTestimonials;

  return (
    <section
      className={`border-b border-border-subtle bg-white ${
        mode === "preview" ? "py-16 sm:py-20 lg:py-24" : "py-14 sm:py-20"
      }`}
    >
      <Container>
        {hasTestimonials ? (
          <>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                kicker="Depoimentos"
                title="Avaliações autorizadas de clientes"
                description="Relatos reais de empresas e clientes particulares atendidos pela Alves Elétrica."
              />

              {mode === "preview" && (
                <div className="shrink-0">
                  <ButtonLink
                    href="/depoimentos"
                    variant="outline-dark"
                    size="md"
                  >
                    Ver todos os depoimentos
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-soft p-6"
                >
                  <div>
                    <MessageSquareQuote
                      className="h-7 w-7 text-accent"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-sm leading-relaxed text-ink">
                      “{item.quote}”
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-border-subtle pt-4">
                    <p className="font-display text-sm font-bold text-navy-dark">
                      {item.authorName}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {[item.roleOrCompany, item.segment]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </>
        ) : (
          /* Aviso discreto e objetivo na página /depoimentos */
          <div className="mx-auto max-w-3xl rounded-2xl border border-border-subtle bg-surface-soft p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-dark text-accent">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-navy-dark sm:text-2xl">
                  Avaliações de clientes em atualização
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Publicamos neste espaço somente depoimentos reais com
                  autorização expressa de clientes atendidos. Caso já tenha
                  contratado serviços de Roberto Gomes / Alves Elétrica e queira
                  enviar seu relato, utilize o link abaixo.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink
                    href="/contato?assunto=depoimento"
                    variant="navy"
                    size="md"
                  >
                    Enviar avaliação autorizada
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/contato" variant="outline-dark" size="md">
                    Solicitar orçamento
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
