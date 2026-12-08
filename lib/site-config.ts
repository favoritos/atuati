/**
 * Configurações centrais do site da AtuaTI.
 *
 * Tudo o que depende de decisão comercial fica aqui, num único lugar.
 * Os valores podem ser definidos por variáveis de ambiente no momento do build
 * (Amplify → App settings → Environment variables) sem editar código:
 *
 *   NEXT_PUBLIC_WHATSAPP_NUMBER      Número oficial, só dígitos, com DDI e DDD. Ex.: 5511912345678
 *   NEXT_PUBLIC_GTM_ID               ID do Google Tag Manager (GTM-XXXXXXX). Vazio = sem GTM.
 */

/**
 * PENDENTE: o projeto atual não tem número de WhatsApp publicado
 * ("O número de atendimento será conectado aqui").
 * Este valor de reserva é propositalmente inválido (DDD 00) para que nenhuma
 * mensagem chegue a terceiros antes da definição do número oficial.
 */
export const WHATSAPP_PLACEHOLDER = "5500000000000";

const rawWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const siteConfig = {
  name: "AtuaTI",
  url: "https://www.atuati.com.br",
  whatsappNumber: rawWhatsApp || WHATSAPP_PLACEHOLDER,
  whatsappIsPlaceholder: !rawWhatsApp,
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
