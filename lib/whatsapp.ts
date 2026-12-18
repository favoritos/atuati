import { siteConfig } from "./site-config";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Mensagens por intenção. Cada botão específico usa a sua, para que o assunto
 * já chegue preenchido e a pessoa inicie a conversa com um toque.
 */
export const messages = {
  general: "Olá! Vim pelo site da AtuaTI e gostaria de conversar sobre um orçamento.",
  sites: "Olá! Quero criar ou melhorar o site da minha empresa. Podem me ajudar?",
  /** Página de campanha /sites-e-marketing/criacao-de-sites. */
  siteCampaign: "Olá! Vim pela página de criação de sites da AtuaTI e gostaria de pedir um orçamento para o meu negócio.",
  landing: "Olá! Preciso de uma landing page para uma campanha. Podem me ajudar?",
  presence: "Olá! Quero organizar o Perfil da Empresa no Google e as redes sociais da minha empresa.",
  bundle: "Olá! Tenho interesse no pacote Site + Perfil da Empresa no Google + WhatsApp.",
  ads: "Olá! Quero anunciar minha empresa. Podem fazer um orçamento para meus anúncios?",
  support: "Olá! Preciso resolver um problema de TI na minha empresa. Podem me ajudar?",
  network: "Olá! Preciso de ajuda com a rede, o Wi-Fi ou o cabeamento da minha empresa.",
  systems: "Olá! Preciso instalar ou atualizar um sistema na minha empresa. Podem me ajudar?",
  serviceDesk: "Olá! Quero suporte mensal de TI para a minha equipe. Podem me explicar os planos?",
  /** Página de campanha /suporte-de-ti/gestao-de-ti. */
  managedIt: "Olá! Vim pelo site da AtuaTI e quero uma proposta de suporte e gestão de TI para a minha empresa.",
  security: "Olá! Quero um orçamento de segurança eletrônica (câmeras, interfone, alarme ou controle de acesso).",
} as const;

export type MessageKey = keyof typeof messages;

/** Rota da página de campanha de criação de sites. */
export const siteCampaignPath = "/sites-e-marketing/criacao-de-sites";

/** Rota da página de campanha de suporte e gestão de TI. */
export const managedItPath = "/suporte-de-ti/gestao-de-ti";

/**
 * Mensagem e serviço dos contatos globais (cabeçalho, rodapé e botão flutuante).
 * Nas páginas de campanha, eles mantêm a mensagem específica do serviço.
 */
export function pageContact(pathname: string | null) {
  if (pathname === siteCampaignPath) return { message: messages.siteCampaign, service: "criacao-de-sites" };
  if (pathname === managedItPath) return { message: messages.managedIt, service: "gestao-de-ti" };
  return { message: messages.general, service: "geral" };
}
