import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Projetos Realizados",
  description:
    "Portfólio reservado exclusivamente para fotografias reais e autorizadas de serviços elétricos executados pela Alves Elétrica.",
  path: "/projetos",
});

export default function ProjetosPage() {
  return (
    <>
      <PageHero
        kicker="Portfólio Real"
        title="Projetos realizados pela Alves Elétrica"
        description="Galeria estruturada exclusivamente para fotografias reais de serviços executados, separada das imagens ilustrativas institucionais."
        breadcrumbLabel="Projetos"
        breadcrumbPath="/projetos"
      />

      <ProjectsSection mode="full" />

      <CtaBanner
        title="Tem um projeto elétrico em andamento ou planejado?"
        description="Compartilhe sua necessidade conosco e solicite uma avaliação técnica transparente."
        sourceContext="Projetos"
      />
    </>
  );
}
