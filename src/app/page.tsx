import React from "react";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { ServicesPreviewSection } from "@/components/sections/ServicesPreviewSection";
import { CorporateSection } from "@/components/sections/CorporateSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Serviços Elétricos, Instalações e Manutenção Profissional",
  description: withConfirmedRegion(
    "Eletricista profissional com 20 anos de experiência. Instalações elétricas, manutenção elétrica empresarial, industrial, comercial, para galpões, condomínios, contêineres e residências."
  ),
  path: "/",
  keywords: [
    "eletricista profissional",
    "serviços elétricos",
    "instalações elétricas",
    "manutenção elétrica",
    "serviços elétricos para empresas",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DifferentialsSection />
      <ServicesPreviewSection />
      <CorporateSection />
      <AboutPreviewSection />
      <ProjectsSection mode="preview" />
      <TestimonialsSection mode="preview" />
      <CtaBanner sourceContext="Início" />
    </>
  );
}
