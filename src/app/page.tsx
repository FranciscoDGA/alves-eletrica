import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero title="Soluções elétricas com compromisso, qualidade e confiança." subtitle="20 anos de experiência profissional autônoma. Atendimento para empresas e clientes particulares." cta="Solicitar orçamento" />
      <section className="section">
        <div className="container grid md:grid-cols-3 gap-6">
          {[
            { t: "Experiência", d: "20 anos de atuação profissional autônoma em serviços elétricos." },
            { t: "Foco empresarial", d: "Atendimento a empresas de médio e grande porte." },
            { t: "Qualidade", d: "Compromisso com segurança, normas e acabamento." },
          ].map((i) => (
            <div key={i.t} className="p-6 border rounded-lg">
              <h3 className="font-bold text-[#0A1F3F]">{i.t}</h3>
              <p className="text-sm mt-2 text-gray-600">{i.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}