import type { CorporateSegment } from "@/types/site";

export const corporateSegments: CorporateSegment[] = [
  {
    id: "industrias",
    title: "Indústrias",
    description:
      "Atendimento técnico alinhado à rotina industrial, priorizando segurança, clareza no escopo e respeito aos procedimentos internos.",
    icon: "factory",
  },
  {
    id: "galpoes",
    title: "Galpões",
    description:
      "Soluções elétricas voltadas para galpões logísticos, centros de armazenagem e áreas operacionais de amplo porte.",
    icon: "warehouse",
  },
  {
    id: "empresas-comerciais",
    title: "Empresas Comerciais",
    description:
      "Suporte elétrico para lojas, escritórios, clínicas e operações comerciais que precisam de confiabilidade no dia a dia.",
    icon: "building",
  },
  {
    id: "construtoras",
    title: "Construtoras",
    description:
      "Atuação técnica organizada para demandas de obra, adequações e apoio em etapas elétricas mediante alinhamento de escopo.",
    icon: "zap",
  },
  {
    id: "condominios",
    title: "Condomínios",
    description:
      "Atendimento estruturado para síndicos e administradoras em demandas elétricas de condomínios comerciais e residenciais.",
    icon: "shield-check",
  },
  {
    id: "predios",
    title: "Prédios",
    description:
      "Serviços elétricos voltados à conservação, segurança e organização da infraestrutura elétrica predial.",
    icon: "building",
  },
  {
    id: "conteineres",
    title: "Contêineres",
    description:
      "Soluções elétricas adaptadas para contêineres operacionais, administrativos, comerciais ou de apoio em canteiros.",
    icon: "box",
  },
  {
    id: "medio-grande-porte",
    title: "Empresas de Médio e Grande Porte",
    description:
      "Atendimento consultivo e direto com o profissional responsável, avaliando demandas específicas com transparência sobre prazos e viabilidade.",
    icon: "wrench",
  },
];

export const corporateEngagementModels = [
  {
    title: "Serviços Pontuais",
    tag: "Demanda específica",
    description:
      "Atendimento direcionado para necessidades específicas de instalação, ajuste, reforma ou correção elétrica, com escopo e orçamento definidos previamente.",
    points: [
      "Levantamento objetivo da necessidade apresentada",
      "Comunicação direta com Roberto Gomes",
      "Escopo, prazo e condições de garantia alinhados antes da execução",
    ],
  },
  {
    title: "Contratos de Manutenção",
    tag: "Sob avaliação técnica",
    description:
      "Possibilidade de estruturar acompanhamento periódico e atendimento de manutenção elétrica conforme o porte da operação e a compatibilidade técnica avaliada em conjunto.",
    points: [
      "Análise prévia da demanda e da periodicidade necessária",
      "Definição clara do escopo incluído no atendimento",
      "Transparência sobre capacidade de atendimento e cronograma",
    ],
  },
] as const;
