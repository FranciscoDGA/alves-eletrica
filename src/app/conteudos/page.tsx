import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, FileText } from "lucide-react";
import { editorialTopics, getPublishedArticles } from "@/content/articles";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Conteúdos Técnicos sobre Elétrica Empresarial e Residencial",
  description: withConfirmedRegion(
    "Espaço editorial da Alves Elétrica estruturado para guias técnicos sobre manutenção elétrica, segurança elétrica, instalações comerciais, instalações industriais, manutenção preventiva e eficiência energética."
  ),
  path: "/conteudos",
  keywords: [
    "manutenção elétrica",
    "segurança elétrica",
    "instalações comerciais",
    "instalações industriais",
    "manutenção preventiva",
    "eficiência energética",
  ],
});

export default function ConteudosPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <PageHero
        kicker="Conteúdos Técnicos"
        title="Guias e orientações sobre instalações e manutenção elétrica"
        description="Base editorial preparada para publicar materiais técnicos objetivos voltados a gestores, responsáveis por manutenção, empresas e clientes particulares."
        breadcrumbLabel="Conteúdos"
        breadcrumbPath="/conteudos"
      />

      {/* Artigos publicados (exibido automaticamente quando houver artigos reais) */}
      {articles.length > 0 ? (
        <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
          <Container>
            <SectionHeader
              kicker="Artigos Publicados"
              title="Leituras técnicas da Alves Elétrica"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-soft p-6 transition-colors hover:border-navy/40 hover:bg-white"
                >
                  <div>
                    <span className="inline-block rounded bg-navy-dark px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                      {article.topicLabel}
                    </span>
                    <h2 className="mt-4 font-display text-xl font-bold text-navy-dark">
                      <Link
                        href={`/conteudos/${article.slug}`}
                        className="hover:text-navy"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-xs text-ink-muted">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readingTimeMinutes} min
                      </span>
                    </div>
                    <Link
                      href={`/conteudos/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-navy hover:text-navy-dark"
                    >
                      Ler
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : (
        <section className="border-b border-border-subtle bg-white py-14 sm:py-16">
          <Container>
            <div className="rounded-2xl border border-navy/15 bg-surface-soft p-7 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-navy-dark px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Compromisso com Conteúdo Útil</span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-navy-dark sm:text-2xl">
                    Estrutura editorial pronta para artigos técnicos revisados
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    Não publicamos textos genéricos ou superficiais apenas para
                    gerar volume de páginas. Este espaço receberá artigos
                    técnicos objetivos sobre os seis pilares abaixo assim que
                    forem revisados e aprovados pelo profissional responsável.
                  </p>
                </div>

                <ButtonLink href="/contato" variant="navy" size="md">
                  Tirar uma dúvida técnica
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 6 Pilares Editoriais Planejados + Links Internos Estrategicos */}
      <section className="border-b border-border-subtle bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeader
            kicker="Linhas Editoriais"
            title="Temas previstos para nossa base de conhecimento"
            description="Cada tema se conecta diretamente às páginas de serviços e atendimento empresarial para facilitar a consulta técnica."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editorialTopics.map((topic, index) => (
              <article
                key={topic.id}
                className="flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-dark text-accent">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-navy-dark">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <Link
                    href={topic.relatedHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-navy-dark"
                  >
                    {topic.relatedLabel}
                    <ArrowRight
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Precisa de orientação prática para uma demanda elétrica real?"
        description="Envie os detalhes do seu projeto comercial, industrial ou residencial para avaliação direta com Roberto Gomes."
        sourceContext="Conteúdos"
      />
    </>
  );
}
