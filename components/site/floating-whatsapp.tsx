"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-link";

/**
 * Botão flutuante de WhatsApp. Some quando aparece na tela uma área marcada com
 * data-hide-float (planos, seção de contato, rodapé) ou quando o menu móvel está
 * aberto, para não cobrir botões nem links.
 */
export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const visible = new Set<Element>();
    let menuOpen = document.documentElement.hasAttribute("data-menu-open");
    const update = () => setHidden(menuOpen || visible.size > 0);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        update();
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    const observeAll = () => document.querySelectorAll("[data-hide-float]").forEach((el) => io.observe(el));
    observeAll();

    const mo = new MutationObserver(() => {
      menuOpen = document.documentElement.hasAttribute("data-menu-open");
      update();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-menu-open"] });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  const campaign = pathname === "/sites-e-marketing/criacao-de-sites";

  return (
    <a
      className="wa-float"
      data-hidden={hidden ? "" : undefined}
      aria-hidden={hidden ? true : undefined}
      tabIndex={hidden ? -1 : undefined}
      href={whatsappUrl(campaign ? messages.siteCampaign : messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a AtuaTI pelo WhatsApp"
      data-wa=""
      data-wa-service={campaign ? "criacao-de-sites" : "geral"}
      data-wa-location="flutuante"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
