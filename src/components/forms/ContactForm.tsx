"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  categoriaServicoOptions,
  contactFormSchema,
  prazoDesejadoOptions,
  tipoClienteOptions,
} from "@/lib/contact-schema";
import { getWhatsAppHref } from "@/config/site";
import type { WhatsAppOrigin } from "@/config/whatsapp";
import { Button, ButtonLink } from "@/components/ui/Button";

type FieldErrors = Partial<Record<string, string>>;

interface SubmitState {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
}

function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `alves-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function mapCategoryToWhatsAppOrigin(categoria: string): WhatsAppOrigin {
  const lower = categoria.toLowerCase();
  if (lower.includes("residencial")) return "residencial";
  if (lower.includes("comercial")) return "comercial";
  if (lower.includes("industrial")) return "industrial";
  if (lower.includes("manutenção") || lower.includes("manutencao")) {
    return "manutencao";
  }
  return "outros";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const startedAtRef = useRef<number>(Date.now());
  const idempotencyKeyRef = useRef<string>(generateIdempotencyKey());
  const lastSuccessfulFingerprintRef = useRef<string | null>(null);

  const initialTipoCliente = useMemo<"pessoa_fisica" | "pessoa_juridica">(() => {
    const perfil = searchParams.get("perfil")?.toLowerCase();
    const origem = searchParams.get("origem")?.toLowerCase();
    const servico = searchParams.get("servico")?.toLowerCase();
    if (
      perfil === "pessoa_fisica" ||
      perfil === "residencial" ||
      origem === "residencial" ||
      servico?.includes("residencial")
    ) {
      return "pessoa_fisica";
    }
    return "pessoa_juridica";
  }, [searchParams]);

  const initialCategoria = useMemo<
    (typeof categoriaServicoOptions)[number]
  >(() => {
    const origem = searchParams.get("origem")?.toLowerCase();
    const servico = searchParams.get("servico")?.toLowerCase();
    const hint = origem || servico || "";

    if (hint.includes("residencial")) return "Orçamento Residencial";
    if (hint.includes("industrial") || hint.includes("galp")) {
      return "Orçamento Industrial / Galpões";
    }
    if (hint.includes("comercia") || hint.includes("corporativo")) {
      return "Orçamento Comercial / Corporativo";
    }
    if (hint.includes("condom") || hint.includes("préd") || hint.includes("pred")) {
      return "Condomínios e Prédios";
    }
    if (hint.includes("contêiner") || hint.includes("conteiner")) {
      return "Contêineres e Estruturas Modulares";
    }
    if (hint.includes("manuten") || hint.includes("contrato")) {
      return "Contrato de Manutenção";
    }
    if (hint.includes("outros") || hint.includes("profissional")) {
      return "Outros Serviços Elétricos";
    }
    return "Orçamento Comercial / Corporativo";
  }, [searchParams]);

  const initialDescricao = useMemo(() => {
    if (searchParams.get("assunto") === "depoimento") {
      return "Olá, já fui atendido pela Alves Elétrica / Roberto Gomes e gostaria de enviar meu depoimento autorizado: ";
    }
    return "";
  }, [searchParams]);

  const searchKey = searchParams.toString();
  const hasQuerySelection = Boolean(
    searchParams.get("perfil") ||
      searchParams.get("origem") ||
      searchParams.get("servico") ||
      searchParams.get("assunto")
  );
  const showWhatsAppFallbackNotice = searchParams.get("canal") === "whatsapp";

  const [tipoCliente, setTipoCliente] = useState<
    "pessoa_fisica" | "pessoa_juridica"
  >(initialTipoCliente);
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [cidade, setCidade] = useState("");
  const [categoriaServico, setCategoriaServico] =
    useState<(typeof categoriaServicoOptions)[number]>(initialCategoria);
  const [prazoDesejado, setPrazoDesejado] = useState<
    (typeof prazoDesejadoOptions)[number]
  >("Esta semana");
  const [descricao, setDescricao] = useState(initialDescricao);
  const [consentimentoLgpd, setConsentimentoLgpd] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  useEffect(() => {
    if (!hasQuerySelection) return;
    setTipoCliente(initialTipoCliente);
    setCategoriaServico(initialCategoria);
    if (initialDescricao) {
      setDescricao((current) => (current.trim().length === 0 ? initialDescricao : current));
    }
  }, [searchKey, hasQuerySelection, initialTipoCliente, initialCategoria, initialDescricao]);

  const whatsappAlternative = getWhatsAppHref(
    mapCategoryToWhatsAppOrigin(categoriaServico)
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState.status === "submitting") return;

    setErrors({});
    setSubmitState({ status: "idle" });

    const payload = {
      nome,
      empresa,
      telefone,
      email,
      cidade,
      tipo_cliente: tipoCliente,
      categoria_servico: categoriaServico,
      descricao,
      prazo_desejado: prazoDesejado,
      consentimento_lgpd: consentimentoLgpd,
      website,
      formStartedAt: startedAtRef.current,
      idempotencyKey: idempotencyKeyRef.current,
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setSubmitState({
        status: "error",
        message: "Revise os campos destacados antes de enviar sua solicitação.",
      });
      return;
    }

    // Impede envio duplicado imediato no navegador com o mesmo conteudo
    const fingerprint = `${parsed.data.email}|${parsed.data.telefone.replace(/\D/g, "")}|${parsed.data.descricao.toLowerCase()}`;
    if (lastSuccessfulFingerprintRef.current === fingerprint) {
      setSubmitState({
        status: "error",
        message:
          "Esta solicitação já foi enviada recentemente. Caso precise complementar informações, altere a descrição ou fale pelo WhatsApp.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      // Confirmacao exibida SOMENTE quando a operacao real foi concluida no servidor (HTTP 2xx + ok: true)
      if (!response.ok || data.ok !== true) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setSubmitState({
          status: "error",
          message:
            data.message ??
            "Não foi possível concluir o envio agora. Tente novamente ou utilize o atendimento via WhatsApp.",
        });
        return;
      }

      lastSuccessfulFingerprintRef.current = fingerprint;
      idempotencyKeyRef.current = generateIdempotencyKey();
      startedAtRef.current = Date.now();

      setSubmitState({
        status: "success",
        message:
          data.message ??
          "Solicitação registrada com sucesso! Roberto Gomes analisará os detalhes e retornará o contato em breve.",
      });

      setNome("");
      setEmpresa("");
      setTelefone("");
      setEmail("");
      setCidade("");
      setDescricao("");
      setConsentimentoLgpd(false);
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Falha de conexão ao enviar sua solicitação. Verifique sua internet ou utilize o atendimento pelo WhatsApp.",
      });
    }
  }

  const inputBase =
    "mt-1.5 block w-full rounded-md border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 shadow-2xs transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";
  const selectBase =
    "select-clean block w-full appearance-none rounded-md border border-border-subtle bg-white py-2.5 pr-10 pl-3.5 text-sm text-ink shadow-2xs transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="border-b border-border-subtle pb-5">
        <h2 className="font-display text-xl font-bold text-navy-dark sm:text-2xl">
          Solicitação de Orçamento
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Informe os dados essenciais da sua demanda elétrica para avaliação
          técnica e retorno direto.
        </p>
      </div>

      {showWhatsAppFallbackNotice && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-lg border border-navy/20 bg-surface-soft p-4 text-sm text-navy-dark"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-navy"
            aria-hidden="true"
          />
          <p>
            O número oficial de WhatsApp Business está em configuração. Preencha
            o formulário abaixo informando seu WhatsApp para receber retorno
            direto sobre a categoria selecionada.
          </p>
        </div>
      )}

      {/* Tipo de cliente: Pessoa Fisica ou Juridica */}
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-navy-dark">
          Tipo de cliente <span className="text-red-600">*</span>
        </legend>
        <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tipoClienteOptions.map((option) => {
            const selected = tipoCliente === option.value;
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-semibold transition-all ${
                  selected
                    ? "border-navy bg-navy text-white shadow-xs"
                    : "border-border-subtle bg-surface-soft text-ink hover:border-navy/40"
                }`}
              >
                <input
                  type="radio"
                  name="tipo_cliente"
                  value={option.value}
                  checked={selected}
                  onChange={() => setTipoCliente(option.value)}
                  className="sr-only"
                />
                <span
                  className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                    selected
                      ? "border-accent bg-accent"
                      : "border-slate-400 bg-white"
                  }`}
                  aria-hidden="true"
                />
                <span className="leading-snug">{option.label}</span>
              </label>
            );
          })}
        </div>
        {errors.tipo_cliente && (
          <p className="mt-1.5 text-xs text-red-600">{errors.tipo_cliente}</p>
        )}
      </fieldset>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Nome completo */}
        <div>
          <label
            htmlFor="nome"
            className="block text-sm font-semibold text-navy-dark"
          >
            Nome completo <span className="text-red-600">*</span>
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? "nome-error" : undefined}
            placeholder="Seu nome completo"
            className={`${inputBase} ${errors.nome ? "border-red-500" : ""}`}
          />
          {errors.nome && (
            <p id="nome-error" className="mt-1.5 text-xs text-red-600">
              {errors.nome}
            </p>
          )}
        </div>

        {/* Nome da empresa (opcional) */}
        <div>
          <label
            htmlFor="empresa"
            className="block text-sm font-semibold text-navy-dark"
          >
            Nome da empresa{" "}
            <span className="font-normal text-ink-muted">(opcional)</span>
          </label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            autoComplete="organization"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            aria-invalid={Boolean(errors.empresa)}
            aria-describedby={errors.empresa ? "empresa-error" : undefined}
            placeholder={
              tipoCliente === "pessoa_juridica"
                ? "Empresa, indústria ou condomínio"
                : "Caso represente uma empresa"
            }
            className={`${inputBase} ${errors.empresa ? "border-red-500" : ""}`}
          />
          {errors.empresa && (
            <p id="empresa-error" className="mt-1.5 text-xs text-red-600">
              {errors.empresa}
            </p>
          )}
        </div>

        {/* Telefone / WhatsApp */}
        <div>
          <label
            htmlFor="telefone"
            className="block text-sm font-semibold text-navy-dark"
          >
            Telefone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            aria-invalid={Boolean(errors.telefone)}
            aria-describedby={errors.telefone ? "telefone-error" : undefined}
            placeholder="(DDD) 00000-0000"
            className={`${inputBase} ${errors.telefone ? "border-red-500" : ""}`}
          />
          {errors.telefone && (
            <p id="telefone-error" className="mt-1.5 text-xs text-red-600">
              {errors.telefone}
            </p>
          )}
        </div>

        {/* E-mail */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-navy-dark"
          >
            E-mail <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="seu@email.com.br"
            className={`${inputBase} ${errors.email ? "border-red-500" : ""}`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Cidade */}
        <div>
          <label
            htmlFor="cidade"
            className="block text-sm font-semibold text-navy-dark"
          >
            Cidade <span className="text-red-600">*</span>
          </label>
          <input
            id="cidade"
            name="cidade"
            type="text"
            autoComplete="address-level2"
            required
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            aria-invalid={Boolean(errors.cidade)}
            aria-describedby={errors.cidade ? "cidade-error" : undefined}
            placeholder="Cidade / UF do atendimento"
            className={`${inputBase} ${errors.cidade ? "border-red-500" : ""}`}
          />
          {errors.cidade && (
            <p id="cidade-error" className="mt-1.5 text-xs text-red-600">
              {errors.cidade}
            </p>
          )}
        </div>

        {/* Prazo desejado */}
        <div>
          <label
            htmlFor="prazo_desejado"
            className="block text-sm font-semibold text-navy-dark"
          >
            Prazo desejado para atendimento{" "}
            <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="prazo_desejado"
              name="prazo_desejado"
              value={prazoDesejado}
              onChange={(e) =>
                setPrazoDesejado(
                  e.target.value as (typeof prazoDesejadoOptions)[number]
                )
              }
              aria-invalid={Boolean(errors.prazo_desejado)}
              className={`${selectBase} ${
                errors.prazo_desejado ? "border-red-500" : ""
              }`}
            >
              {prazoDesejadoOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
          {errors.prazo_desejado && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.prazo_desejado}
            </p>
          )}
        </div>

        {/* Categoria do servico */}
        <div className="sm:col-span-2">
          <label
            htmlFor="categoria_servico"
            className="block text-sm font-semibold text-navy-dark"
          >
            Categoria do serviço <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="categoria_servico"
              name="categoria_servico"
              value={categoriaServico}
              onChange={(e) =>
                setCategoriaServico(
                  e.target.value as (typeof categoriaServicoOptions)[number]
                )
              }
              aria-invalid={Boolean(errors.categoria_servico)}
              className={`${selectBase} ${
                errors.categoria_servico ? "border-red-500" : ""
              }`}
            >
              {categoriaServicoOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
          {errors.categoria_servico && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.categoria_servico}
            </p>
          )}
        </div>
      </div>

      {/* Descricao da necessidade */}
      <div className="mt-5">
        <label
          htmlFor="descricao"
          className="block text-sm font-semibold text-navy-dark"
        >
          Descrição da necessidade <span className="text-red-600">*</span>
        </label>
        <textarea
          id="descricao"
          name="descricao"
          rows={5}
          required
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          aria-invalid={Boolean(errors.descricao)}
          aria-describedby={errors.descricao ? "descricao-error" : undefined}
          placeholder="Descreva o ambiente, o tipo de serviço necessário e se busca atendimento pontual ou avaliação de contrato de manutenção."
          className={`${inputBase} resize-y ${
            errors.descricao ? "border-red-500" : ""
          }`}
        />
        {errors.descricao && (
          <p id="descricao-error" className="mt-1.5 text-xs text-red-600">
            {errors.descricao}
          </p>
        )}
      </div>

      {/* Campo Honeypot anti-spam invisivel */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Aviso de privacidade e consentimento LGPD */}
      <div className="mt-5 rounded-lg border border-border-subtle bg-surface-soft p-4">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-navy-dark">
              Privacidade e LGPD:
            </strong>{" "}
            coletamos apenas os dados estritamente necessários para responder ao
            seu pedido de orçamento e contato técnico. Suas informações não são
            vendidas nem compartilhadas para fins publicitários.
          </p>
        </div>

        <label className="mt-3 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink">
          <input
            type="checkbox"
            checked={consentimentoLgpd}
            onChange={(e) => setConsentimentoLgpd(e.target.checked)}
            aria-invalid={Boolean(errors.consentimento_lgpd)}
            className="mt-0.5 h-4 w-4 rounded border-border-subtle text-navy focus:ring-navy"
          />
          <span>
            Concordo com o tratamento destes dados exclusivamente para retorno
            do meu orçamento, conforme a{" "}
            <Link
              href="/politica-de-privacidade"
              className="font-semibold text-navy underline hover:text-navy-dark"
            >
              Política de Privacidade
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.consentimento_lgpd && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.consentimento_lgpd}
          </p>
        )}
      </div>

      {/* Mensagem de sucesso (somente quando confirmado de fato pelo servidor) */}
      {submitState.status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-semibold">Solicitação enviada com sucesso</p>
              <p className="mt-1 leading-relaxed">{submitState.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mensagem de erro clara + alternativa WhatsApp */}
      {submitState.status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div className="flex-1">
              <p className="font-semibold">Não foi possível concluir o envio</p>
              <p className="mt-1 leading-relaxed">{submitState.message}</p>
              {whatsappAlternative.isConfigured && (
                <div className="mt-3">
                  <ButtonLink
                    href={whatsappAlternative.href}
                    external
                    variant="navy"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4 text-accent" />
                    Enviar diretamente pelo WhatsApp
                  </ButtonLink>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Botoes de acao + alternativa direta WhatsApp */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitState.status === "submitting"}
          className="w-full sm:w-auto"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Enviando solicitação...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Solicitar orçamento
            </>
          )}
        </Button>

        {whatsappAlternative.isConfigured ? (
          <ButtonLink
            href={whatsappAlternative.href}
            external
            variant="outline-dark"
            size="lg"
            className="w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-navy" aria-hidden="true" />
            Preferir falar pelo WhatsApp
          </ButtonLink>
        ) : (
          <span className="text-xs text-ink-muted">
            Alternativa via WhatsApp será habilitada assim que o número
            comercial for configurado.
          </span>
        )}
      </div>
    </form>
  );
}
