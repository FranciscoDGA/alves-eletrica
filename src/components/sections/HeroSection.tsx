import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Box,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Warehouse,
  Zap,
} from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const heroHighlights = [
  {
    icon: Award,
    label: "20 anos de experiência em serviços elétricos",
  },
  {
    icon: Building2,
    label: "Atendimento corporativo, industrial, comercial e residencial",
  },
  {
    icon: CheckCircle2,
    label: "Orçamento com avaliação técnica prévia",
  },
  {
    icon: ShieldCheck,
    label: "Garantia conforme condições de cada serviço contratado",
  },
] as const;

const brandSegments = [
  { label: "Residencial", icon: Home },
  { label: "Comercial", icon: Building2 },
  { label: "Industrial", icon: Factory },
  { label: "Condomínios", icon: Building2 },
  { label: "Galpões", icon: Warehouse },
  { label: "Contêineres", icon: Box },
] as const;

export function HeroSection() {
  const whatsapp = getWhatsAppHref("profissional");

  return (
    <section className="relative overflow-hidden bg-navy-dark text-white">
      {/* Imagem decorativa de fundo (tratada como decorativa para leitores de tela) */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={siteConfig.illustrativeImages.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-dark/94 to-navy-dark/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/50" />
        <div className="absolute inset-0 bg-tech-grid opacity-55" />
      </div>

      <Container className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl">
          {/* Badges factuais: experiência + região (somente quando confirmada) */}
          <div className="animate-fade-up flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-accent bg-navy-deep/90 px-3.5 py-1.5 shadow-md sm:px-4">
              <Zap
                className="h-3.5 w-3.5 shrink-0 fill-accent text-accent sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-white sm:text-xs sm:tracking-[0.14em]">
                {siteConfig.experienceYears} anos de experiência profissional
              </span>
            </div>

            {siteConfig.contact.serviceRegion && (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy-deep/80 px-3.5 py-1.5 text-xs font-medium text-slate-100">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.serviceRegion}</span>
              </div>
            )}
          </div>

          {/* Título Principal */}
          <h1 className="animate-fade-up animate-delay-100 mt-6 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl sm:leading-[1.06] lg:text-[3.5rem]">
            ENERGIA,{" "}
            <span className="text-accent">SEGURANÇA E CONFIANÇA</span> PARA SEUS
            PROJETOS.
          </h1>

          {/* Subtítulo */}
          <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Soluções elétricas profissionais para empresas, indústrias,
            comércios e residências.
          </p>

          {/* Botões principais — WhatsApp somente quando número oficial estiver configurado */}
          <div className="animate-fade-up animate-delay-200 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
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
                className="border-white/80 bg-white/10 hover:bg-white hover:text-navy-dark"
              >
                <MessageCircle
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                Falar pelo WhatsApp
              </ButtonLink>
            ) : (
              <ButtonLink
                href="/empresas"
                variant="outline-light"
                size="lg"
                className="border-white/80 bg-white/10 hover:bg-white hover:text-navy-dark"
              >
                Atendimento para empresas
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>

        {/* Faixa de pilares */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {heroHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-lg border border-accent/25 bg-navy-deep/80 px-4 py-3.5 backdrop-blur-xs"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold leading-snug text-white">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Barra de segmentos */}
        <div className="mt-8 border-t border-accent/35 pt-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-accent/60">
            {brandSegments.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.label}
                  className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-navy/50 px-3 py-2.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    {seg.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
