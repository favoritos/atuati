import { siteConfig } from "./site-config";

type TrackingWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

const { id: adsId, whatsappConversionLabel } = siteConfig.googleAds;
const adsSendTo = whatsappConversionLabel ? `${adsId}/${whatsappConversionLabel}` : "";

/** Empilha um evento no dataLayer, lido pelo Google Tag Manager. Sem GTM, é inofensivo. */
export function pushEvent(event: Record<string, unknown>) {
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(event);
}

/**
 * Envia a conversão do Google Ads "Clique no WhatsApp – AtuaTI". Mede o clique, não a conversa iniciada.
 * É a única implementação dessa conversão: o contêiner do Tag Manager não tem tag de conversão.
 * O comando gtag entra na fila do dataLayer e a tag do Google (carregada pelo contêiner) o
 * processa respeitando o estado de consentimento que estiver configurado.
 */
export function sendWhatsAppConversion() {
  if (!adsSendTo) return;
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  w.gtag =
    w.gtag ||
    function gtag() {
      // A tag do Google só reconhece comandos empilhados como "arguments".
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  w.gtag("event", "conversion", { send_to: adsSendTo });
}
