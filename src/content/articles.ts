export type EditorialTopicId =
  | "manutencao-eletrica"
  | "seguranca-eletrica"
  | "instalacoes-comerciais"
  | "instalacoes-industriais"
  | "manutencao-preventiva"
  | "eficiencia-energetica";

export interface EditorialTopic {
  id: EditorialTopicId;
  title: string;
  description: string;
  relatedHref: string;
  relatedLabel: string;
}

export interface EditorialArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface EditorialArticle {
  slug: string;
  title: string;
  excerpt: string;
  topicId: EditorialTopicId;
  topicLabel: string;
  authorName: string;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt?: string;
  readingTimeMinutes: number;
  keywords: string[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: EditorialArticleSection[];
  published: boolean;
}

export const editorialTopics: EditorialTopic[] = [
  {
    id: "manutencao-eletrica",
    title: "Manutenção Elétrica",
    description:
      "Boas práticas para diagnóstico, conservação de quadros e redução de paradas inesperadas em empresas e imóveis.",
    relatedHref: "/servicos#manutencao-avaliacao",
    relatedLabel: "Ver categoria de manutenção",
  },
  {
    id: "seguranca-eletrica",
    title: "Segurança Elétrica",
    description:
      "Orientações técnicas sobre proteção de pessoas, equipamentos e prevenção de falhas e sobrecargas.",
    relatedHref: "/sobre",
    relatedLabel: "Conhecer nossa postura técnica",
  },
  {
    id: "instalacoes-comerciais",
    title: "Instalações Comerciais",
    description:
      "Planejamento e organização elétrica para escritórios, lojas, clínicas, condomínios e prédios comerciais.",
    relatedHref: "/servicos#comercial-corporativo",
    relatedLabel: "Ver soluções comerciais",
  },
  {
    id: "instalacoes-industriais",
    title: "Instalações Industriais",
    description:
      "Confiabilidade elétrica, organização de infraestrutura e atendimento estruturado para indústrias e galpões.",
    relatedHref: "/empresas",
    relatedLabel: "Ver atendimento empresarial",
  },
  {
    id: "manutencao-preventiva",
    title: "Manutenção Preventiva",
    description:
      "Como inspeções programadas ajudam gestores e síndicos a evitar falhas críticas e custos emergenciais.",
    relatedHref: "/empresas",
    relatedLabel: "Avaliar contrato de manutenção",
  },
  {
    id: "eficiencia-energetica",
    title: "Eficiência Energética",
    description:
      "Critérios práticos para uso consciente de energia, balanceamento e redução de desperdícios operacionais.",
    relatedHref: "/contato",
    relatedLabel: "Solicitar avaliação técnica",
  },
];

/**
 * ARTIGOS TÉCNICOS DA ALVES ELÉTRICA
 *
 * REGRA EDITORIAL DE SEO:
 * Não publique artigos superficiais, genéricos ou repetitivos apenas para
 * gerar volume de páginas. Cadastre aqui somente conteúdos técnicos originais
 * revisados pelo responsável (`published: true`).
 */
export const editorialArticles: EditorialArticle[] = [];

export function getPublishedArticles(): EditorialArticle[] {
  return editorialArticles
    .filter((article) => article.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedArticleBySlug(
  slug: string
): EditorialArticle | undefined {
  return getPublishedArticles().find((article) => article.slug === slug);
}
