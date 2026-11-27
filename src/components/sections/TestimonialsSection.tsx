import React from "react";
import { ArrowRight, MessageSquareQuote, ShieldCheck } from "lucide-react";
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
  const visibleTestimonials =
    mode === "preview" ? realTestimonials.slice(0, 3) : realTestimonials;

  return (
    <section
      className={`border-b border-border-subtle bg-white ${
        mode === "preview" ? "py-16 sm:py-20 lg:py-24" : "py-14 sm:py-20"
      }`}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            kicker="Depoimentos"
            title="Avaliações reais e autorizadas de clientes"
            description="A credibilidade da Alves Elétrica é construída na entrega de cada serviço. Publicamos aqui exclusivamente depoimentos reais autorizados por clientes atendidos."
          />

          {mode === "preview" && (
            <div className="shrink-0">
              <ButtonLink href="/depoimentos" variant="outline-dark" size="md">
                Ver seção de depoimentos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          )}
        </div>

        {hasTestimonials ? (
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
        ) : (
          <div className="mt-10 rounded-2xl border border-border-subtle bg-surface-soft p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3.5 py-1 text-xs font-semibold text-navy">
                  <ShieldCheck
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>Política de transparência: zero depoimentos fictícios</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-navy-dark sm:text-2xl">
                  Espaço preparado para avaliações verificadas de clientes
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Com a estruturação institucional da Alves Elétrica, estamos
                  reunindo formalmente os depoimentos autorizados de empresas e
                  clientes atendidos ao longo da trajetória de Roberto Gomes.
                  Assim que autorizados, os relatos reais serão publicados neste
                  espaço.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <ButtonLink
                  href="/contato?assunto=depoimento"
                  variant="navy"
                  size="md"
                  className="w-full lg:w-auto"
                >
                  Já é cliente? Enviar avaliação
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <p className="text-xs text-ink-muted lg:text-right">
                  Publicação somente mediante autorização expressa do cliente.
                </p>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
