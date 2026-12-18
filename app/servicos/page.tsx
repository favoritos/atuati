import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cctv, Headphones, MonitorSmartphone } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumb, ContactBand } from "@/components/site/blocks";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { areas, services } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Nossos serviços",
  description:
    "Sites e marketing, suporte de TI com planos de Service Desk e segurança eletrônica para pequenas empresas em São Paulo e região.",
  alternates: { canonical: "/servicos" },
};

type Item = { label: string; text: string; href: string };

function Area({
  id,
  icon,
  title,
  text,
  items,
  actions,
  tint,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  text: string;
  items: Item[];
  actions: ReactNode;
  tint?: boolean;
}) {
  return (
    <section className={`section${tint ? " section-tint" : ""}`} id={id} aria-labelledby={`${id}-titulo`}>
      <div className="wrap area-detail">
        <div className="area-detail-intro">
          <span className="row-icon">{icon}</span>
          <h2 id={`${id}-titulo`}>{title}</h2>
          <p>{text}</p>
          <div className="area-detail-actions">{actions}</div>
        </div>
        <ul className="area-detail-list">
          {items.map((it) => (
            <li key={it.href + it.label}>
              <Link href={it.href} className="area-item">
                <span>
                  <strong>{it.label}</strong>
                  {it.text}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ServicosPage() {
  return (
    <>
      <section className="hero hero-compact" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumb items={[{ label: "Nossos serviços" }]} />
          <h1>O que sua empresa precisa?</h1>
          <p className="hero-lead">Escolha a área e veja o que dá para contratar. O orçamento é feito pelo WhatsApp.</p>
        </div>
      </section>

      <Area
        id="sites-e-marketing"
        icon={<MonitorSmartphone size={22} aria-hidden="true" />}
        title={areas.sites.name}
        text="Para quem quer ser encontrado na internet e receber mais contatos de clientes."
        items={[
          { label: "Sites institucionais e landing pages", text: "Páginas claras para apresentar a empresa ou uma oferta.", href: services.sites.href },
          { label: "Perfil da Empresa no Google e redes sociais", text: "Google, Instagram e Facebook com as informações certas.", href: services.presence.href },
          { label: "Gestão de tráfego pago", text: "Anúncios no Google Ads e no Meta Ads (Instagram e Facebook).", href: services.ads.href },
          { label: "Site + Perfil da Empresa no Google + WhatsApp", text: "Os três canais prontos e ligados entre si.", href: "/sites-e-marketing#site-google-whatsapp" },
        ]}
        actions={
          <Link className="text-link" href={areas.sites.href}>
            <span>Conhecer sites e marketing</span> <ArrowRight size={17} aria-hidden="true" />
          </Link>
        }
      />

      <Area
        id="suporte-de-ti"
        tint
        icon={<Headphones size={22} aria-hidden="true" />}
        title={areas.support.name}
        text="Para resolver um problema agora ou ter suporte todo mês para a equipe."
        items={[
          { label: services.managedIt.name, text: "Servidores Windows e Linux, redes, backup e suporte mensal.", href: services.managedIt.href },
          { label: "Atendimento avulso", text: "Computadores, softwares, Wi-Fi, redes e cabeamento.", href: services.support.href },
          { label: "Instalação e atualização de sistemas", text: "Instalação, configuração e atualização assistida.", href: services.systems.href },
          { label: "Service Desk", text: "Planos Essencial, Equipe e Gerenciado.", href: `${services.serviceDesk.href}#planos` },
        ]}
        actions={
          <>
            <WhatsAppLink className="btn btn-primary" message={messages.support} service={services.support.id} location="servicos">
              <WhatsAppIcon /> Pedir suporte avulso
            </WhatsAppLink>
            <Link className="btn btn-secondary" href={`${services.serviceDesk.href}#planos`}>Comparar planos</Link>
          </>
        }
      />

      <Area
        id="seguranca-eletronica"
        icon={<Cctv size={22} aria-hidden="true" />}
        title={areas.security.name}
        text="Para proteger o imóvel e controlar quem entra."
        items={[
          { label: "Câmeras de segurança (CFTV)", text: "Imagens ao vivo e gravadas, também pelo celular.", href: `${areas.security.href}#cameras` },
          { label: "Interfones, controle de acesso e alarmes", text: "Videoporteiro, fechaduras, alarme de intrusão e de incêndio.", href: `${areas.security.href}#solucoes` },
        ]}
        actions={
          <Link className="text-link" href={areas.security.href}>
            <span>Conhecer soluções de segurança</span> <ArrowRight size={17} aria-hidden="true" />
          </Link>
        }
      />

      <ContactBand />
    </>
  );
}
