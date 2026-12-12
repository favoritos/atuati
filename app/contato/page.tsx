import type { Metadata } from "next";
import { ArrowRight, Phone } from "lucide-react";
import { Breadcrumb, SectionHead } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { services } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a AtuaTI pelo WhatsApp. Escolha o assunto e a mensagem já vai preenchida.",
  alternates: { canonical: "/contato" },
};

const topics = [
  { label: services.sites.name, message: messages.sites, service: services.sites.id },
  { label: services.presence.name, message: messages.presence, service: services.presence.id },
  { label: services.ads.name, message: messages.ads, service: services.ads.id },
  { label: services.support.name, message: messages.support, service: services.support.id },
  { label: services.systems.name, message: messages.systems, service: services.systems.id },
  { label: services.serviceDesk.name, message: messages.serviceDesk, service: services.serviceDesk.id },
  { label: "Segurança eletrônica", message: messages.security, service: "seguranca-eletronica" },
];

export default function ContatoPage() {
  return (
    <>
      <section className="hero hero-compact" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumb items={[{ label: "Contato" }]} />
          <h1>Fale com a AtuaTI</h1>
          <p className="hero-lead">Escolha o assunto e a conversa abre no WhatsApp com a mensagem pronta. {siteConfig.coverage.summary}</p>
          <div className="hero-actions">
            <WhatsAppLink className="btn btn-whatsapp" message={messages.general} service="geral" location="hero-contato">
              <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
            </WhatsAppLink>
            <PhoneLink className="btn btn-ghost" service="geral" location="hero-contato">
              <Phone size={18} aria-hidden="true" /> Ligar {siteConfig.phone.display}
            </PhoneLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="assuntos-titulo" data-hide-float="">
        <div className="wrap">
          <SectionHead id="assuntos-titulo" kicker="Assuntos" title="Sobre o que você quer conversar?" />
          <ul className="topic-list">
            {topics.map((t) => (
              <li key={t.service}>
                <WhatsAppLink className="topic" message={t.message} service={t.service} location="contato-assuntos">
                  <span>{t.label}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
