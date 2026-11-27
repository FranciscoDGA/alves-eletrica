import type { PortfolioProject } from "@/types/site";

export const portfolioSegments = [
  "Todos",
  "Industrial",
  "Galpões",
  "Comercial",
  "Corporativo",
  "Condomínios",
  "Contêineres",
  "Residencial",
] as const;

/**
 * PORTFÓLIO DE TRABALHOS REAIS DA ALVES ELÉTRICA
 *
 * REGRA EDITORIAL:
 * Adicione aqui exclusivamente serviços efetivamente realizados pela Alves Elétrica,
 * acompanhados de fotografias reais armazenadas em `public/images/portfolio/`.
 * Nunca utilize imagens ilustrativas ou bancos de imagem nesta lista.
 */
export const realProjects: PortfolioProject[] = [];
