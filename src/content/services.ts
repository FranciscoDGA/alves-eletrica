import type { ServiceCategory } from "../types/site.ts";

/**
 * Categorias de servicos eletricos da Alves Eletrica.
 * Conteudo intencionalmente estruturado por frentes de atuacao sem inventar
 * especialidades tecnicas nao confirmadas pelo proprietario.
 * Edite `confirmedHighlights` assim que Roberto Gomes validar a lista detalhada.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "industrial-galpoes",
    slug: "industrial-galpoes",
    title: "Ambientes Industriais e Galpões",
    shortDescription:
      "Atendimento elétrico estruturado para áreas produtivas, galpões logísticos e instalações com exigência de segurança operacional.",
    detailedDescription:
      "Categoria voltada às necessidades elétricas de ambientes industriais e galpões, com foco em organização técnica, segurança e confiabilidade para a rotina da operação.",
    audience: "Indústrias, galpões logísticos e áreas operacionais",
    icon: "factory",
    confirmedHighlights: [],
    pendingNote:
      "Escopo técnico detalhado sujeito a avaliação prévia e confirmação conforme a demanda apresentada.",
  },
  {
    id: "comercial-corporativo",
    slug: "comercial-corporativo",
    title: "Empresas e Ambientes Comerciais",
    shortDescription:
      "Soluções elétricas para estabelecimentos comerciais, escritórios e empresas de pequeno, médio e grande porte.",
    detailedDescription:
      "Atendimento direcionado a empresas comerciais e espaços corporativos que buscam execução organizada, clareza na comunicação e previsibilidade no andamento dos serviços.",
    audience: "Empresas comerciais, escritórios e redes de atendimento",
    icon: "building",
    confirmedHighlights: [],
    pendingNote:
      "Especificações e cronograma definidos mediante análise técnica no local ou via documentação do cliente.",
  },
  {
    id: "condominios-predios",
    slug: "condominios-predios",
    title: "Condomínios e Prédios",
    shortDescription:
      "Suporte elétrico para áreas comuns e demandas prediais, com atenção à segurança e ao funcionamento contínuo.",
    detailedDescription:
      "Atendimento voltado a síndicos, administradoras e responsáveis prediais, focado em intervenções elétricas planejadas e atendimento cuidadoso em áreas coletivas.",
    audience: "Condomínios residenciais, comerciais e edifícios",
    icon: "warehouse",
    confirmedHighlights: [],
    pendingNote:
      "Atividades específicas confirmadas conforme vistoria e levantamento técnico da edificação.",
  },
  {
    id: "conteineres",
    slug: "conteineres",
    title: "Contêineres e Estruturas Modulares",
    shortDescription:
      "Atendimento elétrico dedicado a contêineres utilizados em operações comerciais, canteiros, apoio logístico e projetos modulares.",
    detailedDescription:
      "Categoria dedicada às particularidades elétricas de contêineres e módulos, respeitando o layout funcional e as condições de uso de cada unidade.",
    audience: "Empresas, construtoras e operações com módulos e contêineres",
    icon: "box",
    confirmedHighlights: [],
    pendingNote:
      "Escopo ajustado ao projeto e finalidade operacional de cada contêiner.",
  },
  {
    id: "manutencao-avaliacao",
    slug: "manutencao-avaliacao",
    title: "Manutenção e Adequações Elétricas",
    shortDescription:
      "Atendimento para serviços pontuais e avaliação de demandas recorrentes de manutenção elétrica, conforme escopo acordado.",
    detailedDescription:
      "Frente voltada a diagnósticos, correções e acompanhamento de demandas elétricas, permitindo estruturar atendimentos pontuais ou planos de manutenção compatíveis com a necessidade do cliente.",
    audience: "Empresas, gestores de manutenção e clientes particulares",
    icon: "wrench",
    confirmedHighlights: [],
    pendingNote:
      "Condições de atendimento recorrente ou pontual avaliadas individualmente conforme escopo e viabilidade.",
  },
  {
    id: "residencial",
    slug: "residencial",
    title: "Atendimento Residencial",
    shortDescription:
      "Serviços elétricos residenciais com o mesmo rigor técnico, organização e compromisso aplicados ao mercado corporativo.",
    detailedDescription:
      "Atendimento a residências e clientes particulares que procuram um profissional experiente, transparente no orçamento e comprometido com segurança e acabamento.",
    audience: "Casas, apartamentos e reformas residenciais",
    icon: "home",
    confirmedHighlights: [],
    pendingNote:
      "Orçamento elaborado com base na necessidade informada e avaliação técnica do ambiente.",
  },
];

export const attendanceSteps = [
  {
    step: "01",
    title: "Contato Inicial",
    description:
      "Você descreve a necessidade do ambiente, tipo de imóvel ou operação e prazo desejado.",
  },
  {
    step: "02",
    title: "Avaliação Técnica",
    description:
      "Análise das condições do local ou das informações técnicas para compreender o escopo real.",
  },
  {
    step: "03",
    title: "Proposta Transparente",
    description:
      "Apresentação clara do escopo, prazos e condições de garantia aplicáveis ao serviço contratado.",
  },
  {
    step: "04",
    title: "Execução com Qualidade",
    description:
      "Realização do serviço com foco em segurança, organização e comunicação direta com o responsável.",
  },
] as const;
