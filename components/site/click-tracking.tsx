"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";

type DataLayerWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

const { id: adsId, whatsappConversionLabel } = siteConfig.googleAds;
const adsSendTo = whatsappConversionLabel ? `${adsId}/${whatsappConversionLabel}` : "";

/**
 * Registra cliques de contato com um único listener delegado, para não duplicar eventos:
 * - links de WhatsApp (atributo data-wa) → "whatsapp_click"
 * - links de ligação (href="tel:...") → "phone_click"
 * Os dois levam contact_type: "contato". Medem a intenção de contato, nunca um
 * orçamento recebido nem uma venda.
 * Se houver Google Tag Manager, ele lê o dataLayer; sem GTM, o push é inofensivo.
 *
 * Links com data-ads-conversion também enviam, no mesmo clique, a conversão do Google Ads
 * "Clique no WhatsApp – AtuaTI". É a única implementação dessa conversão: o contêiner do
 * Tag Manager não tem tag de conversão. O comando gtag entra na fila do dataLayer e a tag
 * do Google (AW-18406821179, carregada pelo contêiner) o processa respeitando o estado de
 * consentimento que estiver configurado.
 */
export function ClickTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>("a[data-wa], a[href^='tel:']");
      if (!link) return;
      const isPhone = !link.hasAttribute("data-wa");
      const w = window as DataLayerWindow;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: isPhone ? "phone_click" : "whatsapp_click",
        contact_type: "contato",
        contact_method: isPhone ? "telefone" : "whatsapp",
        wa_service: link.dataset.waService ?? "geral",
        wa_plan: link.dataset.waPlan ?? "",
        wa_location: link.dataset.waLocation ?? "",
        page_path: window.location.pathname,
      });
      if (!isPhone && adsSendTo && link.hasAttribute("data-ads-conversion")) {
        w.gtag =
          w.gtag ||
          function gtag() {
            // A tag do Google só reconhece comandos empilhados como "arguments".
            // eslint-disable-next-line prefer-rest-params
            w.dataLayer!.push(arguments);
          };
        w.gtag("event", "conversion", { send_to: adsSendTo });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
