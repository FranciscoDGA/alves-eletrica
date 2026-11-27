import Hero from "@/components/Hero";
export default function Sobre() {
  return (
    <>
      <Hero title="Sobre a Alves Elétrica" subtitle="Roberto Gomes — 20 anos de experiência profissional autônoma em serviços elétricos." />
      <section className="section">
        <div className="container max-w-3xl">
          <p className="text-gray-700 leading-relaxed">
            A Alves Elétrica está em estruturação empresarial, com posicionamento voltado principalmente para empresas de médio e grande porte, sem excluir pequenas empresas e clientes residenciais. Atuação profissional autônoma com compromisso, qualidade e confiança.
          </p>
        </div>
      </section>
    </>
  );
}