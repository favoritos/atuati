/**
 * Configurações centrais do site da AtuaTI.
 *
 * Tudo o que depende de decisão comercial fica aqui, num único lugar.
 * O telefone comercial abaixo alimenta todos os links de WhatsApp (wa.me) e de ligação (tel:).
 *
 *   NEXT_PUBLIC_GTM_ID   Opcional: troca o contêiner do Google Tag Manager (GTM-XXXXXXX).
 *                        Sem a variável, vale o contêiner da AtuaTI (GTM-5QTBXZZ2).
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

/** Contêiner do Google Tag Manager. Só aceita o formato GTM-XXXXXXX; qualquer outro valor desliga o GTM. */
const gtmRaw = (process.env.NEXT_PUBLIC_GTM_ID || "GTM-5QTBXZZ2").trim();
const gtmId = /^GTM-[A-Z0-9]+$/.test(gtmRaw) ? gtmRaw : "";

/**
 * Google Ads (a tag AW-18406821179 é carregada pelo contêiner do Tag Manager acima).
 * whatsappConversionLabel: rótulo da ação de conversão "Clique no WhatsApp – AtuaTI",
 * copiado do Google Ads (Metas > Conversões > a ação > Configuração da tag > send_to,
 * a parte depois da barra). Vazio = nenhuma conversão é enviada.
 */
const googleAds = {
  id: "AW-18406821179",
  whatsappConversionLabel: "wWRFCL3CvMwdELuah8lE",
};

export const siteConfig = {
  name: "AtuaTI",
  cnpj: "70.636.722/0001-12",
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
  gtmId,
  googleAds,
} as const;

/** Menu, home e página de serviços sempre abrem a página interna de Segurança eletrônica. */
export const securityHref = siteConfig.security.page;
