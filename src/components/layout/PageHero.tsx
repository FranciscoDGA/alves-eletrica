import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  buildBreadcrumbJsonLd,
  type BreadcrumbItem,
} from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  breadcrumbPath?: string;
  parentBreadcrumb?: {
    name: string;
    path: string;
  };
}

export function PageHero({
  kicker,
  title,
  description,
  breadcrumbLabel,
  breadcrumbPath,
  parentBreadcrumb,
}: PageHeroProps) {
  const breadcrumbItems: BreadcrumbItem[] = [{ name: "Início", path: "/" }];
  if (parentBreadcrumb) {
    breadcrumbItems.push(parentBreadcrumb);
  }
  if (breadcrumbPath) {
    breadcrumbItems.push({ name: breadcrumbLabel, path: breadcrumbPath });
  }

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-navy-dark text-white">
      {breadcrumbPath && (
        <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-navy/60 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                Início
              </Link>
            </li>
            {parentBreadcrumb && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                </li>
                <li>
                  <Link
                    href={parentBreadcrumb.path}
                    className="transition-colors hover:text-accent"
                  >
                    {parentBreadcrumb.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            </li>
            <li className="text-accent" aria-current="page">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-0.5 w-7 bg-accent" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {kicker}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
