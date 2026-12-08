import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Cctv, Check, ChevronRight, Headphones, Laptop, LockKeyhole,
  MonitorSmartphone, RefreshCw, ServerCog, ShieldCheck, Wifi, Wrench,
} from "lucide-react";
import { ContactBand, SectionHead } from "@/components/site/blocks";
import { LegacyHashRedirect } from "@/components/site/legacy-hash-redirect";
import { WhatsAppLink } from "@/components/site/whatsapp-link";
import { areas, differentials, featuredProject, processSteps } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "AtuaTI | Sites, marketing e suporte de TI para pequenas empresas" },
  description:
    "Criamos sites e campanhas para atrair clientes e cuidamos dos sistemas, computadores e redes da sua equipe. Atendimento presencial em São Paulo e região, e remoto.",
  alternates: { canonical: "/" },
};

/** Linhas do painel ilustrativo (componente da primeira versão do site). */
const opsRows = [
  { icon: Laptop, label: "Computadores", status: "Assistidos" },
  { icon: Wifi, label: "Rede e Wi-Fi", status: "Organizados" },
  { icon: RefreshCw, label: "Sistemas", status: "Atualizados" },
  { icon: LockKeyhole, label: "Dados e acessos", status: "Protegidos" },
];

const benefitIcons = [Headphones, Wrench, ServerCog];

const serviceCards = [
  {
    icon: MonitorSmartphone,
    title: areas.sites.name,
    text: "Crie um site para seu negócio, apareça no Google e divulgue seus serviços com anúncios.",
    highlights: ["Criação de sites", "Perfil da Empresa no Google", "Gestão de tráfego pago"],
    main: { label: "Conhecer sites e marketing", href: areas.sites.href },
  },
  {
    icon: Headphones,
    title: areas.support.name,
    text: "Resolva problemas com computadores, sistemas e redes. Escolha entre atendimento avulso e suporte mensal para sua equipe.",
    highlights: ["Suporte avulso", "Instalação e atualização de sistemas", "Redes e Wi-Fi"],
    main: { label: "Conhecer o suporte de TI", href: areas.support.href },
    secondary: { label: "Comparar planos", href: `${areas.serviceDesk.href}#planos` },
  },
  {
    icon: Cctv,
    title: areas.security.name,
    text: "Instale câmeras, interfones, alarmes e controle de acesso para seu imóvel.",
    highlights: ["Câmeras de segurança (CFTV)", "Interfones e videoporteiros", "Alarmes e controle de acesso"],
    main: { label: "Conhecer soluções de segurança", href: areas.security.href },
  },
];

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />

      <section className="hero hero-home" id="inicio" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <h1>
              Sua empresa funcionando. <em>Sem improviso.</em>
            </h1>
            <p className="hero-lead">
              Criamos sites e campanhas para atrair clientes e cuidamos dos sistemas, computadores e redes que sua equipe usa todos os dias.
            </p>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-primary" message={messages.general} service="geral" location="hero">
                Falar com a AtuaTI <ArrowRight size={18} aria-hidden="true" />
              </WhatsAppLink>
              <a className="hero-link" href="#servicos">
                Explorar serviços <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-notes">
              <span><BadgeCheck size={16} aria-hidden="true" /> Atendimento remoto e presencial</span>
              <span><BadgeCheck size={16} aria-hidden="true" /> São Paulo e região</span>
            </p>
          </div>

          <div
            className="operations-card"
            data-hide-float=""
            role="img"
            aria-label="Ilustração: a AtuaTI acompanha computadores, rede e Wi-Fi, sistemas, dados e acessos da sua empresa."
          >
            <div className="ops-top">
              <span><i className="status-dot" /> Ambiente acompanhado</span>
              <span>AtuaTI</span>
            </div>
            <div className="ops-focus">
              <div className="pulse-ring"><ShieldCheck size={32} /></div>
              <div>
                <small>Objetivo principal</small>
                <strong>Tecnologia em ordem</strong>
                <p>Menos interrupções. Mais tempo para atender clientes.</p>
              </div>
            </div>
            <div className="ops-list">
              {opsRows.map(({ icon: Icon, label, status }) => (
                <div key={label}>
                  <Icon size={19} />
                  <span>{label}</span>
                  <b>{status}</b>
                </div>
              ))}
            </div>
            <div className="ops-footer">Suporte que atua antes do problema crescer.</div>
          </div>
        </div>
      </section>

      <section className="benefits-bar" aria-label="Diferenciais de atendimento">
        <ul className="wrap benefits-grid">
          {differentials.map((d, i) => {
            const Icon = benefitIcons[i];
            return (
              <li key={d.title}>
                <Icon size={22} aria-hidden="true" />
                <span><strong>{d.title}</strong>{d.text}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" id="servicos" aria-labelledby="servicos-titulo">
        <div className="wrap">
          <div className="section-head-row">
            <SectionHead id="servicos-titulo" title="Nossos serviços" />
            <Link className="text-link" href="/servicos">
              <span>Ver todos os serviços</span> <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-cards">
            {serviceCards.map(({ icon: Icon, title, text, highlights, main, secondary }) => (
              <article key={title} className="service-card">
                <span className="row-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p className="service-card-text">{text}</p>
                <ul className="service-card-list" aria-label={`Mais procurados em ${title}`}>
                  {highlights.map((h) => (
                    <li key={h}><Check size={16} aria-hidden="true" /> {h}</li>
                  ))}
                </ul>
                {title === areas.sites.name && featuredProject && (
                  <a className="project-shot" href={featuredProject.url} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={featuredProject.image.src} alt={featuredProject.image.alt} width={featuredProject.image.width} height={featuredProject.image.height} loading="lazy" />
                    <span>{featuredProject.name}: {featuredProject.relation}</span>
                  </a>
                )}
                <div className="service-card-actions">
                  <Link className="text-link" href={main.href}>
                    <span>{main.label}</span> <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  {secondary && (
                    <Link className="text-link text-link-muted" href={secondary.href}>
                      <span>{secondary.label}</span> <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="como-atendemos" aria-labelledby="atendemos-titulo">
        <div className="wrap">
          <SectionHead id="atendemos-titulo" title="Como atendemos" />
          <ol className="process-grid">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
