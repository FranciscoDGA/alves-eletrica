import type { NavItem } from "@/types/site";

export const mainNavItems: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Empresas", href: "/empresas" },
  { label: "Projetos", href: "/projetos" },
  { label: "Depoimentos", href: "/depoimentos" },
  { label: "Contato", href: "/contato" },
];

export const footerServiceLinks: NavItem[] = [
  { label: "Atendimento para Empresas", href: "/empresas" },
  { label: "Indústrias e Galpões", href: "/servicos#industrial-galpoes" },
  { label: "Comércios e Corporativo", href: "/servicos#comercial-corporativo" },
  { label: "Condomínios e Prédios", href: "/servicos#condominios-predios" },
  { label: "Contêineres", href: "/servicos#conteineres" },
  { label: "Residencial", href: "/servicos#residencial" },
];
