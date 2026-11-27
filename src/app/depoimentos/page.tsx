import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Depoimentos de Clientes",
  description:
    "Espaço dedicado exclusivamente a depoimentos reais e autorizados de empresas e clientes atendidos pela Alves Elétrica.",
  path: "/depoimentos",
});

export default function DepoimentosPage() {
  return (
    <>
      <PageHero
        kicker="Confiança Comprovada"
        title="Depoimentos de clientes atendidos"
        description="Compromisso com autenticidade: publicamos somente avaliações reais devidamente autorizadas pelos nossos clientes."
        breadcrumbLabel="Depoimentos"
        breadcrumbPath="/depoimentos"
      />

      <TestimonialsSection mode="full" />

      <CtaBanner
        title="Quer avaliar nosso atendimento para sua empresa ou residência?"
        description="Solicite um orçamento e conheça nossa forma de trabalhar baseada em compromisso, qualidade e transparência."
        sourceContext="Depoimentos"
      />
    </>
  );
}
