/**
 * Catálogo único de serviços, navegação e planos.
 * Menu, títulos de página, cards, comparação e mensagens do WhatsApp leem daqui,
 * para que cada serviço e cada plano tenha sempre o mesmo nome e as mesmas condições.
 */
import { securityHref } from "./site-config";
import { managedItPath, messages, type MessageKey } from "./whatsapp";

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
    href: "/sites-e-marketing/criacao-de-sites",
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
  managedIt: {
    id: "gestao-de-ti",
    name: "Gestão de TI e servidores",
    href: managedItPath,
    message: "managedIt",
  },
} satisfies Record<string, Service>;

const brl = (n: number) => `R$ ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
const siteValues = { professional: 1590, landing: 549 };

/**
 * Preços de entrada da criação de sites (página de campanha, home e Sites e marketing).
 * professional: site profissional + Perfil da Empresa no Google (a partir de). landing: landing page de preço fechado.
 * Domínio e hospedagem são orçados à parte.
 */
export const sitePrices = {
  professional: brl(siteValues.professional),
  landing: brl(siteValues.landing),
};

/** Preços de entrada do suporte e gestão de TI (mensal, por computador, com valor mínimo). */
export const managedItPrices = { perComputer: brl(45), minimum: brl(350) };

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

/** Submenus do cabeçalho: cada área abre a própria página; o submenu leva às seções. */
export const sitesGroup: NavGroup = {
  label: areas.sites.name,
  href: areas.sites.href,
  overview: { label: "Ver Sites e marketing", href: areas.sites.href },
  items: [
    { name: "Criação de sites", href: "/sites-e-marketing/criacao-de-sites" },
    { name: "Landing pages", href: "/sites-e-marketing/criacao-de-sites#landing-page" },
    { name: "Perfil da Empresa no Google", href: "/sites-e-marketing#perfil-no-google" },
    { name: "Gestão de tráfego pago", href: "/sites-e-marketing/gestao-de-trafego-pago" },
  ],
};

export const supportGroup: NavGroup = {
  label: areas.support.name,
  href: areas.support.href,
  overview: { label: "Ver Suporte de TI", href: areas.support.href },
  items: [
    { name: "Gestão de TI e servidores", href: managedItPath },
    { name: "Suporte avulso", href: "/suporte-de-ti#suporte-avulso" },
    { name: "Redes e Wi-Fi", href: "/suporte-de-ti#redes-e-wi-fi" },
    { name: "Instalação e atualização de sistemas", href: "/suporte-de-ti#sistemas-empresariais" },
    { name: "Service Desk e planos", href: "/suporte-de-ti/service-desk" },
  ],
};

/** "Sobre" leva à primeira seção da home, que apresenta a empresa. */
export const aboutHref = "/#sobre";

/** Menu compartilhado: Sobre | Sites e marketing | Suporte de TI | Segurança eletrônica | Contato. */
export const navItems: ({ kind: "link"; link: NavLink } | { kind: "group"; group: NavGroup })[] = [
  { kind: "link", link: { label: "Sobre", href: aboutHref } },
  { kind: "group", group: sitesGroup },
  { kind: "group", group: supportGroup },
  { kind: "link", link: { label: areas.security.name, href: areas.security.href } },
  { kind: "link", link: { label: "Contato", href: "/contato" } },
];

export const navGroups: NavGroup[] = [sitesGroup, supportGroup];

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

/** Compromissos de atendimento (faixa da home e página Sobre). */
export const differentials = [
  { title: "Atendimento direto", text: "Conversamos com você sobre o que seu negócio precisa." },
  { title: "Proposta clara", text: "Você sabe o que está incluso antes de aprovar." },
  { title: "Orientação na entrega", text: "Explicamos como usar o que foi configurado ou instalado, conforme o serviço." },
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
/* Por que escolher a AtuaTI                                          */
/* ------------------------------------------------------------------ */

/**
 * PENDENTE: preencher só depois de confirmar as credenciais
 * (ex.: "AWS Solutions Architect – Associate", "Terraform Associate", "LFCS").
 * Lista vazia = nada é exibido.
 */
export const founderCertifications: string[] = [];

/**
 * Tecnologias e plataformas com que a AtuaTI trabalha. Não indicam parceria oficial:
 * se houver comprovação de programa de parceria, use a identificação exata do programa.
 */
export const technologies = ["Google", "Meta", "AWS", "Intelbras"];

/* ------------------------------------------------------------------ */
/* Case real                                                           */
/* ------------------------------------------------------------------ */

export type CaseStudy = {
  name: string;
  title: string;
  text: string;
  url: string;
  cta: string;
  logo: { src: string; srcSet: string; alt: string; width: number; height: number };
};

/**
 * DiMudança: material fornecido pela AtuaTI (logo e texto).
 * PENDENTE: métricas. Só publicar números (ex.: crescimento de clientes) com a contagem
 * de clientes que contrataram nos dois períodos comparados.
 */
export const featuredCase: CaseStudy = {
  name: "DiMudança",
  title: "DiMudança | Da divulgação na rua aos pedidos de orçamento online",
  text:
    "Antes, a DiMudança dependia principalmente de panfletos e indicações pagas para conseguir novos clientes. Com o site, o Perfil da Empresa no Google e as páginas nas redes sociais, ficou mais fácil encontrar a empresa, conhecer os serviços e pedir orçamento pelo WhatsApp. Os canais digitais passaram a trazer clientes e reduziram a dependência da divulgação tradicional.",
  url: "https://dimudanca.com.br/",
  cta: "Visitar o site da DiMudança",
  logo: {
    src: "/images/dimudanca-logo-320.webp",
    srcSet: "/images/dimudanca-logo-320.webp 320w, /images/dimudanca-logo-640.webp 640w",
    alt: "DiMudança Carretos & Mudanças",
    width: 320,
    height: 79,
  },
};

/* ------------------------------------------------------------------ */
/* Soluções personalizadas (carrossel da home)                         */
/* ------------------------------------------------------------------ */

export type SolutionCategory = {
  id: string;
  name: string;
  href: string;
  items: { name: string; text: string; href: string }[];
};

export const solutionCategories: SolutionCategory[] = [
  {
    id: "sites",
    name: areas.sites.name,
    href: areas.sites.href,
    items: [
      { name: "Site profissional", text: "Site com Perfil da Empresa no Google e pedidos de orçamento pelo WhatsApp.", href: "/sites-e-marketing/criacao-de-sites" },
      { name: "Landing page", text: "Uma página focada numa campanha ou oferta.", href: "/sites-e-marketing/criacao-de-sites#landing-page" },
      { name: "Perfil da Empresa no Google", text: "Sua empresa na busca e no Maps, com as informações certas.", href: "/sites-e-marketing#perfil-no-google" },
      { name: "Google Ads", text: "Anúncios para quem já está procurando o seu serviço.", href: "/sites-e-marketing/gestao-de-trafego-pago#google-ads" },
      { name: "Meta Ads", text: "Divulgação no Instagram e no Facebook para o público certo.", href: "/sites-e-marketing/gestao-de-trafego-pago#meta-ads" },
      { name: "Redes sociais comerciais", text: "Instagram e Facebook com dados de contato e descrição corretos.", href: "/sites-e-marketing#redes-sociais" },
    ],
  },
  {
    id: "suporte",
    name: areas.support.name,
    href: areas.support.href,
    items: [
      { name: "Gestão de TI e servidores", text: "Suporte, servidores Windows e Linux, redes e backup todo mês.", href: managedItPath },
      { name: "Atendimento avulso", text: "Para resolver uma falha ou uma instalação específica.", href: "/suporte-de-ti#suporte-avulso" },
      { name: "Instalação e atualização de sistemas", text: "Instalação, atualização e contato com o fornecedor.", href: "/suporte-de-ti#sistemas-empresariais" },
      { name: "Wi-Fi e redes", text: "Internet caindo ou lenta: encontramos a causa e corrigimos.", href: "/suporte-de-ti#redes-e-wi-fi" },
      { name: "Service Desk", text: "Planos mensais de suporte para a sua equipe.", href: "/suporte-de-ti/service-desk#planos" },
    ],
  },
  {
    id: "seguranca",
    name: areas.security.name,
    href: areas.security.href,
    items: [
      { name: "Câmeras e CFTV", text: "Imagens ao vivo e gravadas, também pelo celular.", href: "/seguranca-eletronica#cameras" },
      { name: "Interfones e videoporteiros", text: "Atenda o portão ou a recepção com áudio e imagem.", href: "/seguranca-eletronica#interfones" },
      { name: "Controle de acesso", text: "Portas liberadas por cartão, senha ou biometria.", href: "/seguranca-eletronica#controle-de-acesso" },
      { name: "Alarme de intrusão", text: "Aviso quando alguém entra fora do horário.", href: "/seguranca-eletronica#alarme-de-intrusao" },
      /* PENDENTE: confirmar o escopo de alarme de incêndio. */
      { name: "Alarme de incêndio", text: "Detectores e sirenes para alertar as pessoas.", href: "/seguranca-eletronica#alarme-de-incendio" },
    ],
  },
];

export { messages };
