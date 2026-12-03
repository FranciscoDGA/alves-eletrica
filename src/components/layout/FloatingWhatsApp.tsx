"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ClipboardList, MessageCircle, X } from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import {
  whatsappOriginOptions,
  whatsappQuickActions,
} from "@/config/whatsapp";

/**
 * Botão flutuante adaptativo:
 * - Quando há número oficial de WhatsApp configurado: abre conversa direta no wa.me
 *   com mensagens personalizadas por origem.
 * - Sem número configurado: apresenta atalho honesto de "Solicitar contato / Pedir orçamento"
 *   para o formulário sem prometer conversa direta pelo WhatsApp.
 * - Oculta-se automaticamente na página /contato para não cobrir campos nem o botão de envio.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Não exibe sobre a própria página de contato para evitar sobreposição em telas pequenas
  if (pathname === "/contato") {
    return null;
  }

  const isWhatsAppReady = siteConfig.contact.hasWhatsApp;

  return (
    <div
      ref={containerRef}
      className="fixed right-3 bottom-3 z-40 flex flex-col items-end sm:right-5 sm:bottom-5"
    >
      {/* Painel de atendimento rápido */}
      {open && (
        <div
          id="floating-contact-panel"
          role="dialog"
          aria-label={
            isWhatsAppReady
              ? "Opções de atendimento via WhatsApp"
              : "Opções para solicitar contato ou orçamento"
          }
          className="mb-3 w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-2xl border border-navy/20 bg-white shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 bg-navy-dark px-5 py-4 text-white">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                {isWhatsAppReady
                  ? `WhatsApp • ${siteConfig.brandName}`
                  : `Atendimento • ${siteConfig.brandName}`}
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {isWhatsAppReady
                  ? "Como podemos ajudar?"
                  : "Solicite seu orçamento"}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                {isWhatsAppReady
                  ? "Escolha o assunto para iniciar a conversa com mensagem direcionada."
                  : "Escolha o tipo de demanda para abrir o formulário já direcionado."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar painel de contato"
              className="rounded-md p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Atendimento Rápido
            </p>
            <div className="mt-2 space-y-2">
              {whatsappQuickActions.map((action) => {
                const target = getWhatsAppHref(action.origin);
                const actionLabel = target.isConfigured
                  ? action.label
                  : action.fallbackLabel;

                const inner = (
                  <>
                    <div>
                      <p className="text-sm font-semibold text-navy-dark group-hover:text-navy">
                        {actionLabel}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {action.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-navy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </>
                );

                const itemClasses =
                  "group flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-soft px-3.5 py-2.5 transition-colors hover:border-navy/40 hover:bg-white";

                return target.isExternal ? (
                  <a
                    key={action.id}
                    href={target.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={itemClasses}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={action.id}
                    href={target.href}
                    onClick={() => setOpen(false)}
                    className={itemClasses}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 border-t border-border-subtle pt-3.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Selecione o Tipo de Orçamento
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {whatsappOriginOptions.map((item) => {
                  const target = getWhatsAppHref(item.origin);
                  const pillClasses =
                    "inline-flex items-center rounded-md border border-navy/20 bg-white px-2.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white";

                  return target.isExternal ? (
                    <a
                      key={item.origin}
                      href={target.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className={pillClasses}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.origin}
                      href={target.href}
                      onClick={() => setOpen(false)}
                      className={pillClasses}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Botão flutuante compacto (não obstrui conteúdo em telas pequenas) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="floating-contact-panel"
        aria-label={
          open
            ? "Fechar opções de contato"
            : isWhatsAppReady
              ? "Abrir atendimento via WhatsApp"
              : "Solicitar orçamento ou contato"
        }
        className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-accent/50 bg-navy-dark px-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-navy-dark">
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : isWhatsAppReady ? (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <span className="hidden pr-0.5 sm:inline">
          {isWhatsAppReady ? "WhatsApp" : "Pedir orçamento"}
        </span>
      </button>
    </div>
  );
}
