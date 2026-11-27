import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
export default function Contato() {
  return (
    <>
      <Hero title="Contato" subtitle="Solicite um orçamento ou fale conosco." />
      <section className="section">
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </>
  );
}