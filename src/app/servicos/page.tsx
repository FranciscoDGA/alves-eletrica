import Hero from "@/components/Hero";
const servicos = ["Instalações elétricas", "Manutenção preventiva e corretiva", "Quadros e painéis elétricos", "Laudos e adequações (a confirmar)", "Projetos elétricos (a confirmar)"];
export default function Servicos() {
  return (
    <>
      <Hero title="Serviços" subtitle="Especialidades elétricas para empresas e residências." />
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-4">
          {servicos.map((s) => (
            <div key={s} className="p-5 border rounded-lg">{s}</div>
          ))}
        </div>
      </section>
    </>
  );
}