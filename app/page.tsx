import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Cctv, ChevronRight, Headphones, Layers, MonitorSmartphone, ServerCog, ShieldCheck,
  Wrench, MessagesSquare,
} from "lucide-react";
import { ContactBand, SectionHead } from "@/components/site/blocks";
import { LegacyHashRedirect } from "@/components/site/legacy-hash-redirect";
import { SolutionsCarousel } from "@/components/site/solutions-carousel";
import { WhatsAppLink } from "@/components/site/whatsapp-link";
import { differentials, featuredCase, founderCertifications, solutionCategories, technologies } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "AtuaTI | Sites, marketing, suporte de TI e segurança eletrônica para pequenas empresas" },
  description:
    "Criamos sites e gerenciamos anúncios, cuidamos dos computadores, sistemas e redes da sua equipe e instalamos soluções de segurança eletrônica. São Paulo e região.",
  alternates: { canonical: "/" },
};

/** Painel ilustrativo da abertura: as três áreas da AtuaTI. */
const opsRows = [
  { icon: MonitorSmartphone, label: "Sites e marketing", detail: "Site, Google e anúncios", status: "Visível" },
  { icon: Headphones, label: "Suporte de TI", detail: "Computadores, sistemas e redes", status: "Em ordem" },
  { icon: Cctv, label: "Segurança eletrônica", detail: "Câmeras, alarmes e acesso", status: "Protegido" },
];

const benefitIcons = [MessagesSquare, BadgeCheck, Wrench];

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />

      <section className="hero hero-home" id="sobre" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow">Presença digital · TI · Segurança</p>
            <h1>
              Tecnologia para pequenas empresas, <em>do site à operação do dia a dia.</em>
            </h1>
            <p className="hero-lead">
              Criamos sites e gerenciamos anúncios para ajudar sua empresa a ser encontrada. Também cuidamos dos computadores, sistemas e
              redes que sua equipe usa no dia a dia e instalamos soluções de segurança eletrônica.
            </p>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-primary" message={messages.general} service="geral" location="hero">
                Falar com a AtuaTI <ArrowRight size={18} aria-hidden="true" />
              </WhatsAppLink>
              <a className="hero-link" href="#servicos">
                Conhecer as soluções <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-notes">
              <span><BadgeCheck size={16} aria-hidden="true" /> Atendimento remoto e presencial</span>
              <span><BadgeCheck size={16} aria-hidden="true" /> São Paulo e região</span>
              <span><BadgeCheck size={16} aria-hidden="true" /> Atendimento 24 horas</span>
            </p>
          </div>

          <div
            className="operations-card"
            data-hide-float=""
            role="img"
            aria-label="Ilustração: a AtuaTI cuida de sites e marketing, suporte de TI e segurança eletrônica da sua empresa."
          >
            <div className="ops-top">
              <span><i className="status-dot" /> Sua empresa, de ponta a ponta</span>
              <span>AtuaTI</span>
            </div>
            <div className="ops-focus">
              <div className="pulse-ring"><Layers size={30} /></div>
              <div>
                <small>Um só parceiro</small>
                <strong>Presença digital, TI e segurança</strong>
                <p>Do primeiro contato do cliente à rotina da equipe.</p>
              </div>
            </div>
            <div className="ops-list">
              {opsRows.map(({ icon: Icon, label, detail, status }) => (
                <div key={label}>
                  <Icon size={19} />
                  <span>{label}<small>{detail}</small></span>
                  <b>{status}</b>
                </div>
              ))}
            </div>
            <div className="ops-footer">Um só contato para o site, a operação e o imóvel.</div>
          </div>
        </div>
      </section>

      <section className="benefits-bar" aria-label="Como atendemos">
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

      <section className="section" id="por-que-a-atuati" aria-labelledby="porque-titulo">
        <div className="wrap">
          <SectionHead id="porque-titulo" title="Por que escolher a AtuaTI?" />
          <div className="why-grid">
            <article className="why-card">
              <span className="row-icon"><ServerCog size={22} aria-hidden="true" /></span>
              <h3>Experiência técnica aplicada ao seu negócio</h3>
              <p>
                A AtuaTI nasceu para levar a experiência de ambientes corporativos à rotina de pequenos negócios. À frente da empresa,
                Guilherme de Oliveira Santos traz mais de seis anos de atuação em infraestrutura, cloud e operações de TI. Essa
                experiência ajuda a planejar mudanças, testar as entregas e orientar quem vai usar a solução.
              </p>
              {founderCertifications.length > 0 && (
                <ul className="tag-list" aria-label="Certificações do profissional">
                  {founderCertifications.map((c) => <li key={c}>{c}</li>)}
                </ul>
              )}
            </article>
            <article className="why-card">
              <span className="row-icon"><ShieldCheck size={22} aria-hidden="true" /></span>
              <h3>Tecnologias escolhidas para cada projeto</h3>
              <p>
                Escolhemos as ferramentas de acordo com o que sua empresa precisa. Google e Meta ajudam na divulgação, AWS pode apoiar
                projetos em nuvem e Intelbras pode compor soluções de segurança eletrônica. A AtuaTI orienta a escolha e explica o que
                entra na proposta.
              </p>
              <ul className="tag-list" aria-label="Tecnologias e plataformas com que trabalhamos">
                {technologies.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="resultados" aria-labelledby="resultados-titulo">
        <div className="wrap">
          <SectionHead id="resultados-titulo" title="Resultados reais para empresas reais" />
          <article className="case-card" aria-labelledby="case-titulo">
            <div className="case-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredCase.logo.src}
                srcSet={featuredCase.logo.srcSet}
                sizes="(max-width: 640px) 70vw, 320px"
                alt={featuredCase.logo.alt}
                width={featuredCase.logo.width}
                height={featuredCase.logo.height}
                loading="lazy"
              />
            </div>
            <div className="case-body">
              <h3 id="case-titulo">{featuredCase.title}</h3>
              <p>{featuredCase.text}</p>
              <a className="btn btn-secondary" href={featuredCase.url} target="_blank" rel="noopener noreferrer">
                {featuredCase.cta} <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="servicos" aria-labelledby="servicos-titulo">
        <div className="wrap">
          <div className="section-head-row">
            <SectionHead id="servicos-titulo" title="Soluções personalizadas" />
            <Link className="text-link" href="/servicos">
              <span>Ver todos os serviços</span> <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <SolutionsCarousel categories={solutionCategories} />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
