"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, MessageCircle, X, Zap } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const whatsapp = getWhatsAppHref("profissional");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled ? "shadow-xl" : ""
      }`}
    >
      {/* Faixa institucional superior (modelo corporativo) */}
      <div className="hidden border-b border-white/10 bg-navy-deep text-xs text-slate-200 lg:block">
        <Container className="flex h-9 items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <Zap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {siteConfig.experienceYears} Anos de Experiência Profissional
            </span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="text-slate-300">{siteConfig.slogan}</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-medium text-slate-300">
            <span>
              Empresas • Indústrias • Comércios • Condomínios • Galpões •
              Residências
            </span>
          </div>
        </Container>
      </div>

      {/* Barra principal de navegacao */}
      <div
        className={`border-b border-accent/25 transition-colors duration-200 ${
          scrolled ? "bg-navy-dark/96 backdrop-blur-md" : "bg-navy-dark"
        }`}
      >
        <Container>
          <div className="flex h-20 items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Alves Elétrica — Ir para a página inicial"
              className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-accent"
            >
              <BrandMark variant="dark" />
            </Link>

            {/* Navegacao Desktop */}
            <nav
              aria-label="Navegação principal"
              className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
            >
              {mainNavItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                      isActive
                        ? "text-accent"
                        : "text-white/90 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTAs Desktop: Branco + Amarelo sobre Azul-escuro */}
            <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
              {whatsapp.isExternal ? (
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar pelo WhatsApp"
                  className="inline-flex items-center gap-2 rounded-md border border-white/85 bg-white px-3.5 py-2 text-sm font-semibold text-navy-dark transition-all hover:bg-surface"
                >
                  <MessageCircle
                    className="h-4 w-4 text-navy"
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline">WhatsApp</span>
                </a>
              ) : (
                <Link
                  href={whatsapp.href}
                  aria-label="Falar pelo WhatsApp"
                  className="inline-flex items-center gap-2 rounded-md border border-white/85 bg-white px-3.5 py-2 text-sm font-semibold text-navy-dark transition-all hover:bg-surface"
                >
                  <MessageCircle
                    className="h-4 w-4 text-navy"
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline">WhatsApp</span>
                </Link>
              )}

              <ButtonLink href="/contato" variant="primary" size="sm">
                Solicitar Orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            {/* Botao Menu Mobile */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu de navegação"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-accent/40 text-white transition-colors hover:bg-white/10 lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-accent" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-accent/30 bg-navy-deep lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
              {mainNavItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-md px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-navy text-accent"
                        : "text-white hover:bg-white/8"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/12 pt-5">
              <ButtonLink
                href="/contato"
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Solicitar Orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="outline-light"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                <MessageCircle
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                Falar pelo WhatsApp
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
