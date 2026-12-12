/**
 * Configurações centrais do site da AtuaTI.
 *
 * Tudo o que depende de decisão comercial fica aqui, num único lugar.
 * O telefone comercial abaixo alimenta todos os links de WhatsApp (wa.me) e de ligação (tel:).
 *
 *   NEXT_PUBLIC_GTM_ID   ID do Google Tag Manager (GTM-XXXXXXX). Vazio = sem GTM.
 */

/** Telefone comercial da AtuaTI: +55 11 92630-1490. */
const phone = {
  /** Só dígitos, com DDI e DDD, para https://wa.me/<número>. */
  whatsapp: "5511926301490",
  /** Formato de exibição. */
  display: "(11) 92630-1490",
  /** Destino de ligação. */
  tel: "tel:+5511926301490",
};

export const siteConfig = {
  name: "AtuaTI",
  url: "https://www.atuati.com.br",
  whatsappNumber: phone.whatsapp,
  phone,
  /** Cobertura confirmada no site atual. */
  coverage: {
    onsite: "São Paulo e região",
    remote: "Atendimento remoto",
    summary: "Atendimento presencial em São Paulo e região, e remoto.",
  },
  security: {
    /** Página própria da frente de segurança no domínio atual. */
    page: "/seguranca-eletronica",
  },
  /** Só aceita o formato GTM-XXXXXXX; qualquer outro valor desliga o GTM. */
  gtmId: /^GTM-[A-Z0-9]+$/.test((process.env.NEXT_PUBLIC_GTM_ID ?? "").trim()) ? (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim() : "",
} as const;

/** Menu, home e página de serviços sempre abrem a página interna de Segurança eletrônica. */
export const securityHref = siteConfig.security.page;
