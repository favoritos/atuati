/**
 * Catálogo único de serviços, navegação e planos.
 * Menu, títulos de página, cards, comparação e mensagens do WhatsApp leem daqui,
 * para que cada serviço e cada plano tenha sempre o mesmo nome e as mesmas condições.
 */
import { securityHref } from "./site-config";
import { messages, type MessageKey } from "./whatsapp";

export type Service = {
  id: string;
  /** Nome usado no menu, no título da seção/página e no pedido de orçamento. */
  name: string;
  href: string;
  message: MessageKey;
};

export const services = {
  sites: {
    id: "criacao-de-sites",
    name: "Criação de sites e landing pages",
    href: "/sites-e-marketing#criacao-de-sites",
    message: "sites",
  },
  presence: {
    id: "presenca-digital",
    name: "Presença no Google e redes sociais",
    href: "/sites-e-marketing#presenca-digital",
    message: "presence",
  },
  ads: {
    id: "gestao-de-trafego-pago",
    name: "Gestão de tráfego pago",
    href: "/sites-e-marketing/gestao-de-trafego-pago",
    message: "ads",
  },
  support: {
    id: "suporte-avulso",
    name: "Suporte avulso e redes",
    href: "/suporte-de-ti#suporte-avulso",
    message: "support",
  },
  systems: {
    id: "sistemas-empresariais",
    name: "Instalação e atualização de sistemas",
    href: "/suporte-de-ti#sistemas-empresariais",
    message: "systems",
  },
  serviceDesk: {
    id: "service-desk",
    name: "Service Desk e planos",
    href: "/suporte-de-ti/service-desk",
    message: "serviceDesk",
  },
} satisfies Record<string, Service>;

export type NavGroup = {
  label: string;
  href: string;
  overview: { label: string; href: string };
  items: { name: string; href: string }[];
};

export type NavLink = { label: string; href: string };

/** Áreas de serviço, com os nomes usados no menu, na home e na página geral. */
export const areas = {
  sites: { name: "Sites e marketing", href: "/sites-e-marketing" },
  support: { name: "Suporte de TI", href: "/suporte-de-ti" },
  serviceDesk: { name: "Service Desk", href: "/suporte-de-ti/service-desk" },
  security: { name: "Segurança eletrônica", href: securityHref },
};

export const servicesGroup: NavGroup = {
  label: "Nossos serviços",
  href: "/servicos",
  overview: { label: "Ver todos os serviços", href: "/servicos" },
  items: [areas.sites, areas.support, areas.serviceDesk],
};

/** Menu compartilhado: Nossos serviços (com submenu) | Segurança eletrônica | Contato. */
export const navItems: ({ kind: "link"; link: NavLink } | { kind: "group"; group: NavGroup })[] = [
  { kind: "group", group: servicesGroup },
  { kind: "link", link: { label: areas.security.name, href: areas.security.href } },
  { kind: "link", link: { label: "Contato", href: "/contato" } },
];

export const navGroups: NavGroup[] = [servicesGroup];

/**
 * Como a AtuaTI atende: processo descrito no site original ("Como funciona"),
 * com o contato hoje feito pelo WhatsApp.
 */
export const processSteps = [
  { title: "Conversa inicial", text: "Você chama a AtuaTI pelo WhatsApp. Entendemos sua empresa, a equipe e o que mais atrapalha o trabalho." },
  { title: "Diagnóstico", text: "Avaliamos a demanda e identificamos riscos, prioridades e oportunidades de melhoria." },
  { title: "Plano de ação", text: "Você recebe uma proposta clara, com escopo e valor combinados antes de começar." },
  { title: "Atuação", text: "Combinamos o melhor momento e atendemos remotamente ou no local. Quando fizer sentido, seguimos acompanhando." },
];

/** Diferenciais do site original. */
export const differentials = [
  { title: "Atendimento próximo", text: "Sem linguagem complicada" },
  { title: "Solução prática", text: "Foco no que afeta a operação" },
  { title: "Visão preventiva", text: "Organização além do chamado" },
];

/** Soluções de segurança no escopo confirmado. Cada alarme pelo nome; cada uma com sua mensagem. */
export type SecurityService = {
  id: string;
  name: string;
  forWhom: string;
  quote: string;
  message: string;
};

export const securityServices: SecurityService[] = [
  {
    id: "cameras",
    name: "Câmeras de segurança (CFTV)",
    forWhom: "Para acompanhar a entrada, o caixa, o estoque e as áreas internas, ao vivo ou pela gravação.",
    quote: "O orçamento pode incluir câmeras, gravador, armazenamento, cabeamento, instalação e acesso pelo celular.",
    message: "Olá! Quero um orçamento de câmeras de segurança (CFTV) para meu imóvel.",
  },
  {
    id: "interfones",
    name: "Interfones e videoporteiros",
    forWhom: "Para atender o portão ou a recepção com áudio e imagem antes de liberar a entrada.",
    quote: "Pode incluir interfone ou videoporteiro, fechadura elétrica e instalação.",
    message: "Olá! Quero um orçamento de interfone ou videoporteiro.",
  },
  {
    id: "controle-de-acesso",
    name: "Controle de acesso",
    forWhom: "Para liberar portas por cartão, senha ou biometria apenas para quem está autorizado.",
    quote: "Pode incluir leitores, fechaduras, cadastro dos usuários e instalação.",
    message: "Olá! Quero um orçamento de controle de acesso.",
  },
  {
    id: "alarme-de-intrusao",
    name: "Alarme de intrusão",
    forWhom: "Para ser avisado quando alguém entra no imóvel fora do horário de funcionamento.",
    quote: "Pode incluir central, sensores de presença e de abertura, sirene e instalação.",
    message: "Olá! Quero um orçamento de alarme de intrusão.",
  },
  {
    id: "alarme-de-incendio",
    name: "Alarme de incêndio",
    forWhom: "Para alertar as pessoas no imóvel sobre fumaça ou fogo o quanto antes.",
    quote: "Pode incluir detectores de fumaça, acionadores manuais, sirenes e instalação.",
    message: "Olá! Quero um orçamento de alarme de incêndio.",
  },
];


/* ------------------------------------------------------------------ */
/* Planos de Service Desk                                              */
/* ------------------------------------------------------------------ */

/**
 * Condições comerciais confirmadas no projeto atual: nenhuma.
 * O site atual tinha "Atendimento avulso" e "Gestão mensal de TI", sem preço,
 * franquia, prazo de resposta ou quantidade de visitas. Por isso todos os valores
 * abaixo aparecem como "Sob orçamento" ou "Conforme proposta" até a definição.
 */
export const SOB_ORCAMENTO = "Sob orçamento";
export const CONFORME_PROPOSTA = "Conforme proposta";
export const INCLUSO = "Incluso";
export const AVULSO = "Avulso, sob orçamento";
export const NAO_INCLUSO = "Não faz parte do plano";

export const planCriteria = [
  { id: "cobertura", label: "Usuários ou equipamentos cobertos" },
  { id: "horario", label: "Horário de atendimento" },
  { id: "remoto", label: "Suporte remoto para usuários" },
  { id: "visitas", label: "Visitas presenciais" },
  { id: "postos", label: "Preparação de computadores e novos usuários" },
  { id: "atualizacoes", label: "Atualizações programadas" },
  { id: "inventario", label: "Inventário de equipamentos" },
  { id: "fornecedores", label: "Acompanhamento de fornecedores" },
] as const;

export type CriterionId = (typeof planCriteria)[number]["id"];

export type Plan = {
  id: "essencial" | "equipe" | "gerenciado";
  name: string;
  forWhom: string;
  price: string;
  includes: string[];
  onProposal: string[];
  criteria: Record<CriterionId, string>;
  cta: string;
  message: string;
};

function planMessage(name: string) {
  return `Olá! Quero consultar o plano ${name} de Service Desk da AtuaTI.`;
}

export const plans: Plan[] = [
  {
    id: "essencial",
    name: "Essencial",
    forWhom: "Para empresas que precisam de ajuda com os chamados do dia a dia.",
    price: SOB_ORCAMENTO,
    includes: ["Canal para a equipe abrir chamados", "Suporte remoto para usuários, acessos, computadores e softwares"],
    onProposal: ["Quantidade de usuários e equipamentos", "Visitas presenciais, cobradas à parte"],
    criteria: {
      cobertura: CONFORME_PROPOSTA,
      horario: CONFORME_PROPOSTA,
      remoto: INCLUSO,
      visitas: AVULSO,
      postos: AVULSO,
      atualizacoes: AVULSO,
      inventario: NAO_INCLUSO,
      fornecedores: NAO_INCLUSO,
    },
    cta: "Consultar plano Essencial",
    message: planMessage("Essencial"),
  },
  {
    id: "equipe",
    name: "Equipe",
    forWhom: "Para empresas que também precisam organizar os postos de trabalho.",
    price: SOB_ORCAMENTO,
    includes: ["Tudo do Essencial", "Preparação de computadores e entrada de novos usuários", "Atualizações programadas"],
    onProposal: ["Quantidade de usuários e equipamentos", "Visitas presenciais conforme a proposta"],
    criteria: {
      cobertura: CONFORME_PROPOSTA,
      horario: CONFORME_PROPOSTA,
      remoto: INCLUSO,
      visitas: CONFORME_PROPOSTA,
      postos: CONFORME_PROPOSTA,
      atualizacoes: CONFORME_PROPOSTA,
      inventario: NAO_INCLUSO,
      fornecedores: NAO_INCLUSO,
    },
    cta: "Consultar plano Equipe",
    message: planMessage("Equipe"),
  },
  {
    id: "gerenciado",
    name: "Gerenciado",
    forWhom: "Para empresas que precisam de acompanhamento contínuo da operação.",
    price: SOB_ORCAMENTO,
    includes: [
      "Tudo do Equipe",
      "Inventário de equipamentos e manutenção planejada",
      "Acompanhamento de fornecedores",
      "Revisão periódica dos chamados",
    ],
    onProposal: ["Quantidade de usuários e equipamentos", "Frequência de visitas e de revisões"],
    criteria: {
      cobertura: CONFORME_PROPOSTA,
      horario: CONFORME_PROPOSTA,
      remoto: INCLUSO,
      visitas: CONFORME_PROPOSTA,
      postos: CONFORME_PROPOSTA,
      atualizacoes: CONFORME_PROPOSTA,
      inventario: CONFORME_PROPOSTA,
      fornecedores: CONFORME_PROPOSTA,
    },
    cta: "Consultar plano Gerenciado",
    message: planMessage("Gerenciado"),
  },
];

/* ------------------------------------------------------------------ */
/* Projeto em destaque                                                 */
/* ------------------------------------------------------------------ */

export type FeaturedProject = {
  name: string;
  relation: string;
  url: string;
  image: { src: string; alt: string; width: number; height: number };
  delivered: string[];
};

/**
 * PENDENTE: DiMudança (negócio da família). Não há captura, link nem descrição
 * do que foi implementado no repositório. A seção da home só aparece quando este
 * objeto for preenchido com material real e autorizado. Não publique métricas ou
 * depoimentos sem dados confirmados.
 */
export const featuredProject: FeaturedProject | null = null;

export { messages };
