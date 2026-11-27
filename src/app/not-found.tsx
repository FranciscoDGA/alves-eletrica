import React from "react";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <Container className="max-w-2xl text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-navy">
          Erro 404
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-dark sm:text-4xl">
          Página não encontrada
        </h1>
        <p className="mt-4 text-base text-ink-muted">
          O endereço acessado não existe ou foi movido. Utilize o botão abaixo
          para retornar à página inicial da Alves Elétrica.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/" variant="navy" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para o início
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
