"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";
import { pushEvent, sendWhatsAppConversion } from "@/lib/tracking";
import { managedItPath, siteCampaignPath } from "@/lib/whatsapp";

/** Páginas de destino das campanhas: nelas, todo link de WhatsApp conta como conversão. */
const campaignPages: string[] = [siteConfig.security.page, siteCampaignPath, managedItPath];

/**
 * Registra cliques de contato com um único listener delegado, para não duplicar eventos:
 * - links de WhatsApp (atributo data-wa) → "whatsapp_click"
 * - links de ligação (href="tel:...") → "phone_click"
 * Os dois levam contact_type: "contato". Medem a intenção de contato, nunca um
 * orçamento recebido nem uma venda.
 *
 * Também enviam, no mesmo clique, a conversão "Clique no WhatsApp – AtuaTI" do Google Ads:
 * - links com data-ads-conversion, em qualquer página;
 * - todos os links de WhatsApp das páginas de campanha (Segurança eletrônica, Criação de
 *   sites e Gestão de TI), inclusive cabeçalho, menu, rodapé e botão flutuante.
 * O formulário de orçamento não é um link e envia a própria conversão (ver SecurityQuote).
 */
export function ClickTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>("a[data-wa], a[href^='tel:']");
      if (!link) return;
      const isPhone = !link.hasAttribute("data-wa");
      const path = window.location.pathname;
      pushEvent({
        event: isPhone ? "phone_click" : "whatsapp_click",
        contact_type: "contato",
        contact_method: isPhone ? "telefone" : "whatsapp",
        wa_service: link.dataset.waService ?? "geral",
        wa_plan: link.dataset.waPlan ?? "",
        wa_location: link.dataset.waLocation ?? "",
        page_path: path,
      });
      const onCampaignPage = campaignPages.includes(path.replace(/\/$/, ""));
      if (!isPhone && (onCampaignPage || link.hasAttribute("data-ads-conversion"))) sendWhatsAppConversion();
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
