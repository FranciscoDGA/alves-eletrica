import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "@/config/site";
import type { WhatsAppOrigin } from "@/config/whatsapp";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

interface CtaBannerProps {
  title?: string;
  description?: string;
  sourceContext?: string;
  whatsappOrigin?: WhatsAppOrigin;
}

export function CtaBanner({
  title = "Precisa de um atendimento elétrico para sua empresa ou residência?",
  description = "Descreva sua demanda pelo formulário para alinhamento técnico e elaboração de orçamento transparente com Roberto Gomes.",
  sourceContext,
  whatsappOrigin = "profissional",
}: CtaBannerProps) {
  const whatsapp = getWhatsAppHref(
    whatsappOrigin !== "profissional"
      ? whatsappOrigin
      : sourceContext === "Empresas"
        ? "empresarial"
        : "profissional"
  );

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-accent"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Solicite seu Orçamento
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/contato" variant="primary" size="lg">
              Solicitar orçamento
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>

            {whatsapp.isConfigured ? (
              <ButtonLink
                href={whatsapp.href}
                external
                variant="outline-light"
                size="lg"
              >
                <MessageCircle
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                Falar pelo WhatsApp
              </ButtonLink>
            ) : (
              <ButtonLink
                href={sourceContext === "Serviços" ? "/empresas" : "/servicos"}
                variant="outline-light"
                size="lg"
              >
                {sourceContext === "Serviços"
                  ? "Atendimento empresarial"
                  : "Ver categorias de serviços"}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
