import Link from "next/link";

const links = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/empresas", label: "Empresas" },
  { href: "/projetos", label: "Projetos" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="bg-[#0A1F3F] text-white sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold">
          Alves <span className="text-[#F5B700]">Elétrica</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#F5B700] transition">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contato" className="btn-primary text-sm">
          Orçamento
        </Link>
      </div>
    </header>
  );
}