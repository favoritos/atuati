"use client";

import { useEffect } from "react";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Registra o clique em qualquer link de WhatsApp (atributo data-wa) com um único
 * listener delegado, para não duplicar eventos. O evento é "whatsapp_click":
 * mede a intenção de contato, não o pedido recebido nem a venda.
 * Se houver Google Tag Manager, ele lê o dataLayer; sem GTM, o push é inofensivo.
 */
export function ClickTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>("a[data-wa]");
      if (!link) return;
      const w = window as DataLayerWindow;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "whatsapp_click",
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
