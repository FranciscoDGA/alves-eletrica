import React, { Suspense } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { whatsappOriginOptions } from "@/config/whatsapp";
import { buildPageMetadata, withConfirmedRegion } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Contato e Orçamento",
  description: withConfirmedRegion(
    "Solicite um orçamento com a Alves Elétrica para demandas elétricas empresariais, industriais, comerciais, condominiais ou residenciais."
  ),
  path: "/contato",
});

export default function ContatoPage() {
  const whatsapp = getWhatsAppHref("profissional");

  const hasConfirmedDirectChannels = Boolean(
    whatsapp.isConfigured ||
      siteConfig.contact.phoneDisplay ||
      siteConfig.contact.email ||
      siteConfig.contact.serviceRegion ||
      siteConfig.contact.businessHours
  );

  return (
    <>
      <PageHero
        kicker="Contato"
        title="Solicite um orçamento ou envie sua demanda elétrica"
        description="Atendemos empresas de médio e grande porte, pequenas empresas, condomínios e clientes residenciais com comunicação transparente e retorno direto."
        breadcrumbLabel="Contato"
        breadcrumbPath="/contato"
      />

      <section className="bg-surface py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Formulário */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border-subtle bg-white p-8 text-sm text-ink-muted">
                    Carregando formulário de orçamento...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Painel lateral — exibe somente canais realmente configurados e confirmados */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-navy/15 bg-navy-dark p-6 text-white shadow-md sm:p-7">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Atendimento Direto
                </span>

                <h2 className="mt-3 font-display text-xl font-bold text-white">
                  Conduzido por {siteConfig.ownerName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {siteConfig.experienceYears} anos de experiência profissional
                  em serviços elétricos para demandas empresariais e
                  residenciais.
                </p>

                {hasConfirmedDirectChannels && (
                  <dl className="mt-6 space-y-4 border-t border-white/12 pt-5 text-sm">
                    {whatsapp.isConfigured && (
                      <div className="flex items-start gap-3">
                        <MessageCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-slate-400">
                            WhatsApp Business
                          </dt>
                          <dd className="mt-0.5 text-slate-100">
                            <a
                              href={whatsapp.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-accent hover:underline"
                            >
                              {siteConfig.contact.phoneDisplay ??
                                "Iniciar conversa no WhatsApp"}
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}

                    {siteConfig.contact.phoneDisplay &&
                      !whatsapp.isConfigured && (
                        <div className="flex items-start gap-3">
                          <Phone
                            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs uppercase tracking-wider text-slate-400">
                              Telefone
                            </dt>
                            <dd className="mt-0.5 text-slate-100">
                              {siteConfig.contact.phoneDisplay}
                            </dd>
                          </div>
                        </div>
                      )}

                    {siteConfig.contact.email && (
                      <div className="flex items-start gap-3">
                        <Mail
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-slate-400">
                            E-mail comercial
                          </dt>
                          <dd className="mt-0.5 text-slate-100">
                            <a
                              href={`mailto:${siteConfig.contact.email}`}
                              className="hover:text-accent"
                            >
                              {siteConfig.contact.email}
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}

                    {siteConfig.contact.serviceRegion && (
                      <div className="flex items-start gap-3">
                        <MapPin
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-slate-400">
                            Região de atendimento
                          </dt>
                          <dd className="mt-0.5 text-slate-100">
                            {siteConfig.contact.serviceRegion}
                          </dd>
                        </div>
                      </div>
                    )}

                    {siteConfig.contact.businessHours && (
                      <div className="flex items-start gap-3">
                        <Clock
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-slate-400">
                            Horário
                          </dt>
                          <dd className="mt-0.5 text-slate-100">
                            {siteConfig.contact.businessHours}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>
                )}

                {whatsapp.isConfigured && (
                  <div className="mt-6">
                    <ButtonLink
                      href={whatsapp.href}
                      external
                      variant="primary"
                      size="md"
                      className="w-full"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Falar pelo WhatsApp
                    </ButtonLink>
                  </div>
                )}
              </div>

              {/* Atalhos direcionados por tipo de demanda */}
              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <h3 className="font-display text-sm font-bold text-navy-dark">
                  Atendimento direcionado por demanda
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {whatsapp.isConfigured
                    ? "Escolha o assunto para iniciar a conversa já direcionada no WhatsApp:"
                    : "Selecione o tipo de demanda para preencher automaticamente a categoria no formulário:"}
                </p>
                <ul className="mt-3.5 space-y-2">
                  {whatsappOriginOptions.map((item) => {
                    const target = getWhatsAppHref(item.origin);
                    const classes =
                      "flex items-center justify-between rounded-lg border border-border-subtle bg-surface-soft px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-white";
                    return (
                      <li key={item.origin}>
                        {target.isExternal ? (
                          <a
                            href={target.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={classes}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-navy"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link href={target.href} className={classes}>
                            <span>{item.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-navy"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <div className="flex items-start gap-3">
                  <UserCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-navy-dark">
                      Para orçamentos mais ágeis
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      Informe o tipo de imóvel ou operação, a cidade, o prazo
                      desejado e se busca atendimento pontual ou avaliação para
                      manutenção periódica.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 border-t border-border-subtle pt-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Garantia definida com clareza conforme as condições de cada
                    serviço contratado.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
