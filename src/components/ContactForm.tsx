"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  }

  if (sent) return <p className="text-green-700 font-semibold">Solicitação enviada. Retornaremos em breve.</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <input required placeholder="Nome" className="w-full border rounded px-3 py-2" />
      <input required type="email" placeholder="E-mail" className="w-full border rounded px-3 py-2" />
      <input placeholder="Telefone / WhatsApp" className="w-full border rounded px-3 py-2" />
      <input placeholder="Empresa (opcional)" className="w-full border rounded px-3 py-2" />
      <textarea required placeholder="Descreva o serviço desejado" rows={4} className="w-full border rounded px-3 py-2" />
      <button disabled={loading} className="btn-primary">{loading ? "Enviando..." : "Enviar solicitação"}</button>
    </form>
  );
}