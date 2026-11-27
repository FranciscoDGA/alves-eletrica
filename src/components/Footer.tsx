export default function Footer() {
  return (
    <footer className="bg-[#06152E] text-white py-10">
      <div className="container grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg">Alves Elétrica</h3>
          <p className="text-sm text-gray-300 mt-2">Soluções elétricas com compromisso, qualidade e confiança.</p>
        </div>
        <div>
          <h4 className="font-semibold">Contato</h4>
          <p className="text-sm text-gray-300 mt-2">WhatsApp: (a informar)</p>
          <p className="text-sm text-gray-300">E-mail: (a informar)</p>
        </div>
        <div>
          <h4 className="font-semibold">Área de atendimento</h4>
          <p className="text-sm text-gray-300 mt-2">(a informar)</p>
        </div>
      </div>
      <div className="container mt-8 border-t border-gray-700 pt-4 text-xs text-gray-400">
        © 2026 Alves Elétrica. Todos os direitos reservados.
      </div>
    </footer>
  );
}