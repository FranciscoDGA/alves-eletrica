import Hero from "@/components/Hero";
export default function Empresas() {
  return (
    <>
      <Hero title="Atendimento para Empresas" subtitle="Contratos de manutenção e projetos elétricos para o mercado corporativo." />
      <section className="section">
        <div className="container max-w-3xl">
          <p className="text-gray-700">Atendimento a empresas de médio e grande porte, com foco em confiabilidade, segurança e continuidade operacional. Solicite uma proposta.</p>
          <a href="/contato" className="btn-primary mt-6 inline-block">Solicitar proposta</a>
        </div>
      </section>
    </>
  );
}