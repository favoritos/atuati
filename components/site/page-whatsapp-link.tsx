"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { pageContact } from "@/lib/whatsapp";
import { WhatsAppLink } from "./whatsapp-link";

/** Link de WhatsApp de áreas globais: usa a mensagem da página atual (ver pageContact). */
export function PageWhatsAppLink({ location, className, children }: { location: string; className?: string; children: ReactNode }) {
  const contact = pageContact(usePathname());
  return (
    <WhatsAppLink message={contact.message} service={contact.service} location={location} className={className}>
      {children}
    </WhatsAppLink>
  );
}
