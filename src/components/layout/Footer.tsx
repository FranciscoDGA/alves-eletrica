import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { footerServiceLinks, mainNavItems } from "@/config/navigation";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/layout/Container";

export function Footer() {
  const whatsapp = getWhatsAppHref("geral");
  const currentYear = new Date().getFullYear();

  const hasDirectChannels = Boolean(
    whatsapp.isConfigured ||
      siteConfig.contact.phoneDisplay ||
      siteConfig.contact.email ||
      siteConfig.contact.serviceRegion ||
      siteConfig.contact.businessHours
  );

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-slate-300">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna 1: Marca e posicionamento */}
          <div className="lg:col-span-4">
            <BrandMark variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Soluções elétricas conduzidas por{" "}
              <strong className="font-semibold text-white">
                {siteConfig.ownerName}
              </strong>{" "}
              ({siteConfig.experienceYears} anos de experiência profissional)
              para ambientes industriais, comerciais, condominiais e
              residenciais.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/25 bg-navy/60 px-3 py-2 text-xs text-slate-200">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>Garantia conforme condições de cada serviço contratado.</span>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/conteudos"
                  className="transition-colors hover:text-white"
                >
                  Conteúdos Técnicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Áreas de atuação */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Áreas de Atuação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Somente canais confirmados + formulário */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Atendimento e Orçamento
            </h2>

            {hasDirectChannels ? (
              <ul className="mt-4 space-y-3 text-sm">
                {whatsapp.isConfigured && (
                  <li className="flex items-start gap-2.5">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <a
                      href={whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      WhatsApp:{" "}
                      {siteConfig.contact.phoneDisplay ?? "Conversar agora"}
                    </a>
                  </li>
                )}

                {siteConfig.contact.phoneDisplay && !whatsapp.isConfigured && (
                  <li className="flex items-start gap-2.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </li>
                )}

                {siteConfig.contact.email && (
                  <li className="flex items-start gap-2.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="transition-colors hover:text-white"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}

                {siteConfig.contact.serviceRegion && (
                  <li className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.serviceRegion}</span>
                  </li>
                )}

                {siteConfig.contact.businessHours && (
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.businessHours}</span>
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Envie os detalhes da sua demanda pelo formulário online para
                avaliação técnica e retorno direto.
              </p>
            )}

            <div className="mt-5">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-md border border-accent/50 bg-accent/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-navy-dark"
              >
                Solicitar Orçamento
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Barra inferior com folga inferior para nunca ser coberta pelo botão flutuante */}
      <div className="border-t border-white/10 bg-black/20">
        <Container className="flex flex-col items-start justify-between gap-3 pt-5 pb-20 text-xs text-slate-400 sm:flex-row sm:items-center sm:pb-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {currentYear} {siteConfig.brandName}. Responsável:{" "}
              {siteConfig.ownerName}.
            </span>
            {siteConfig.legal.cnpj && <span>CNPJ: {siteConfig.legal.cnpj}</span>}
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/politica-de-privacidade"
              className="transition-colors hover:text-white"
            >
              Política de Privacidade
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
