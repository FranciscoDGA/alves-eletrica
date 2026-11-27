export default function Hero({ title, subtitle, cta }: { title: string; subtitle: string; cta?: string }) {
  return (
    <section className="bg-[#0A1F3F] text-white py-24">
      <div className="container text-center">
        <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">{subtitle}</p>
        {cta && (
          <div className="mt-8">
            <a href="/contato" className="btn-primary">{cta}</a>
          </div>
        )}
      </div>
    </section>
  );
}