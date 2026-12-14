import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  message?: string;
  /** Serviço registrado no evento de clique (ex.: "gestao-de-trafego-pago"). */
  service: string;
  /** Plano registrado no evento, quando aplicável. */
  plan?: string;
  /** Onde o botão está (ex.: "hero", "card", "plano"). */
  location: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Também envia a conversão "Clique no WhatsApp – AtuaTI" do Google Ads (ver ClickTracking). */
  adsConversion?: boolean;
};

/** Link de WhatsApp. O clique é registrado uma única vez pelo ClickTracking. */
export function WhatsAppLink({ message, service, plan, location, className, children, ariaLabel, adsConversion }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      data-wa=""
      data-wa-service={service}
      data-wa-plan={plan}
      data-wa-location={location}
      data-ads-conversion={adsConversion ? "" : undefined}
    >
      {children}
    </a>
  );
}

/** Ícone oficial do WhatsApp (glifo), em cor herdada. */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.48-.23-.36A9.43 9.43 0 0 1 2.6 12.05C2.6 6.84 6.84 2.6 12.06 2.6a9.39 9.39 0 0 1 6.68 2.77 9.39 9.39 0 0 1 2.76 6.68c0 5.21-4.24 9.45-9.45 9.45zm8.04-17.5A11.3 11.3 0 0 0 12.05.67C5.78.67.67 5.78.67 12.05c0 2 .52 3.96 1.52 5.69L.57 23.67l6.06-1.59a11.36 11.36 0 0 0 5.42 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  );
}

/** Link de ligação para o telefone comercial. O clique é registrado como "phone_click" pelo ClickTracking. */
export function PhoneLink({ service, location, className, children, onClick }: { service: string; location: string; className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <a href={siteConfig.phone.tel} className={className} data-wa-service={service} data-wa-location={location} onClick={onClick}>
      {children}
    </a>
  );
}
