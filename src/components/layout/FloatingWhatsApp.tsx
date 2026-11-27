"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import {
  whatsappOriginOptions,
  whatsappQuickActions,
} from "@/config/whatsapp";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  const isConfigured = Boolean(siteConfig.contact.whatsappDigits);

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6"
    >
      {/* Painel de atendimento rapido */}
      {open && (
        <div
          id="whatsapp-quick-panel"
          role="dialog"
          aria-label="Canais rápidos de atendimento via WhatsApp"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-navy/20 bg-white shadow-2xl"
        >
          {/* Cabecalho do widget */}
          <div className="flex items-start justify-between gap-3 bg-navy-dark px-5 py-4 text-white">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                WhatsApp Business • {siteConfig.brandName}
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Como podemos ajudar?
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Escolha o assunto para iniciar o atendimento com mensagem
                direcionada.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar opções de WhatsApp"
              className="rounded-md p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[65vh] overflow-y-auto p-4">
            {!isConfigured && (
              <div className="mb-3 rounded-lg border border-amber-300 bg-accent-soft px-3.5 py-2.5 text-xs leading-relaxed text-navy-dark">
                O número comercial de WhatsApp está em ativação. Ao selecionar
                uma opção abaixo, você será direcionado ao formulário com o
                assunto preenchido.
              </div>
            )}

            {/* Chamadas comerciais principais */}
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Atendimento Rápido
            </p>
            <div className="mt-2 space-y-2">
              {whatsappQuickActions.map((action) => {
                const target = getWhatsAppHref(action.origin);
                const inner = (
                  <>
                    <div>
                      <p className="text-sm font-semibold text-navy-dark group-hover:text-navy">
                        {action.label}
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

            {/* Mensagens por origem do contato */}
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

      {/* Botao flutuante */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-quick-panel"
        aria-label={
          open
            ? "Fechar atendimento via WhatsApp"
            : "Abrir atendimento via WhatsApp Business"
        }
        className="group inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-navy-dark px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-navy-dark">
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <span className="hidden pr-1 sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
