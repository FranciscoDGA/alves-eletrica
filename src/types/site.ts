export type ServiceIconKey =
  | "factory"
  | "building"
  | "warehouse"
  | "home"
  | "box"
  | "shield-check"
  | "wrench"
  | "zap";

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  audience: string;
  icon: ServiceIconKey;
  /**
   * Campo preparado para complementacao pelo proprietario com os servicos
   * especificos confirmados para esta categoria.
   */
  confirmedHighlights: string[];
  pendingNote: string;
}

export interface CorporateSegment {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  segment:
    | "Industrial"
    | "Comercial"
    | "Galpões"
    | "Condomínios"
    | "Contêineres"
    | "Residencial"
    | "Corporativo";
  location?: string;
  year?: string;
  summary: string;
  scope: string[];
  /** Caminho relativo em /images/portfolio/... (apenas fotografias reais) */
  imageUrl: string;
  imageAlt: string;
}

export interface ClientTestimonial {
  id: string;
  authorName: string;
  roleOrCompany?: string;
  segment: string;
  quote: string;
  authorizedDate?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
