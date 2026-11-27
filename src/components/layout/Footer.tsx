import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { footerServiceLinks, mainNavItems } from "@/config/navigation";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/layout/Container";

export function Footer() {
  const whatsapp = getWhatsAppHref(
    "Olá! Vim pelo site da Alves Elétrica e gostaria de mais informações."
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-slate-300">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna 1: Marca e posicionamento */}
          <div className="lg:col-span-4">
            <BrandMark variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.slogan} Atuação conduzida por{" "}
              <strong className="font-semibold text-white">
                {siteConfig.ownerName}
              </strong>
              , com {siteConfig.experienceYears} anos de experiência profissional
              em serviços elétricos para empresas, indústrias, comércios e
              residências.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/25 bg-navy/60 px-3 py-2 text-xs text-slate-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>Garantia conforme condições dos serviços contratados.</span>
            </div>
          </div>

          {/* Coluna 2: Navegacao */}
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

          {/* Coluna 3: Servicos */}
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

          {/* Coluna 4: Contatos e canais */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Atendimento e Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {whatsapp.isConfigured ? (
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    WhatsApp:{" "}
                    {siteConfig.contact.phoneDisplay ?? "Atendimento direto"}
                  </a>
                ) : (
                  <Link
                    href={whatsapp.href}
                    className="transition-colors hover:text-white"
                  >
                    WhatsApp:{" "}
                    <span className="text-slate-400">
                      canal em ativação — fale pelo formulário
                    </span>
                  </Link>
                )}
              </li>

              {siteConfig.contact.phoneDisplay && (
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </li>
              )}

              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    E-mail profissional em definição
                  </span>
                )}
              </li>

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

            <div className="mt-5">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-navy-dark"
              >
                Solicitar Orçamento Online
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Barra inferior */}
      <div className="border-t border-white/10 bg-black/20">
        <Container className="flex flex-col items-start justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row sm:items-center">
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
