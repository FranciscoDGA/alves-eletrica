import React from "react";
import { Award, CheckCircle2, Layers, UserCheck } from "lucide-react";
import { differentials } from "@/content/about";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [Award, CheckCircle2, UserCheck, Layers] as const;

export function DifferentialsSection() {
  return (
    <section className="border-b border-border-subtle bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          kicker="Diferenciais"
          title="Postura técnica e seriedade em cada atendimento"
          description="Construímos cada serviço sobre fundamentos sólidos de experiência prática, organização e transparência para clientes corporativos e particulares."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={item.id}
                className="group relative flex flex-col rounded-xl border border-border-subtle bg-surface-soft p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/35 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-accent transition-colors group-hover:bg-navy-dark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-muted/70">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-navy-dark">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>

                <div className="mt-auto pt-5" aria-hidden="true">
                  <span className="block h-0.5 w-8 bg-accent/70 transition-all duration-200 group-hover:w-14 group-hover:bg-accent" />
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
