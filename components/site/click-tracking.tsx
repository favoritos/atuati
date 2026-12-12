"use client";

import { useEffect } from "react";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Registra cliques de contato com um único listener delegado, para não duplicar eventos:
 * - links de WhatsApp (atributo data-wa) → "whatsapp_click"
 * - links de ligação (href="tel:...") → "phone_click"
 * Os dois levam contact_type: "contato". Medem a intenção de contato, nunca um
 * orçamento recebido nem uma venda.
 * Se houver Google Tag Manager, ele lê o dataLayer; sem GTM, o push é inofensivo.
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
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
