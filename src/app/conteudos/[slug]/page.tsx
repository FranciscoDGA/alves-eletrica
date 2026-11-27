import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, UserCheck } from "lucide-react";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
} from "@/content/articles";
import { buildPageMetadata } from "@/lib/seo";
import { buildArticleJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    return { title: "Conteúdo não encontrado" };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/conteudos/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    excerpt: article.excerpt,
    slug: article.slug,
    topic: article.topicLabel,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    authorName: article.authorName,
  });

  return (
    <>
      <JsonLd data={articleJsonLd} />

      <PageHero
        kicker={article.topicLabel}
        title={article.title}
        description={article.excerpt}
        breadcrumbLabel={article.title}
        breadcrumbPath={`/conteudos/${article.slug}`}
        parentBreadcrumb={{ name: "Conteúdos", path: "/conteudos" }}
      />

      <article className="bg-white py-14 sm:py-20">
        <Container className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-5 border-b border-border-subtle pb-6 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-navy" aria-hidden="true" />
              {article.authorName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-navy" aria-hidden="true" />
              Publicado em {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-navy" aria-hidden="true" />
              {article.readingTimeMinutes} min de leitura
            </span>
          </div>

          <div className="mt-8 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-navy-dark">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-ink-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface-soft p-6 sm:flex-row sm:items-center">
            <Link
              href="/conteudos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar para Conteúdos
            </Link>
            <ButtonLink
              href={article.relatedServiceHref}
              variant="navy"
              size="sm"
            >
              {article.relatedServiceLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </article>

      <CtaBanner sourceContext="Conteúdos" />
    </>
  );
}
