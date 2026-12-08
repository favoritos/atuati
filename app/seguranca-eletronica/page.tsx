import type { Metadata } from "next";
import { Bell, Flame, KeyRound, Siren } from "lucide-react";
import { PageHero, Photo, SectionHead, photos } from "@/components/site/blocks";
import { SecurityQuote } from "@/components/site/security-quote";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { securityServices } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Instalação de câmeras e segurança eletrônica",
  description:
    "Câmeras de segurança (CFTV), interfones e videoporteiros, controle de acesso, alarme de intrusão e alarme de incêndio em São Paulo e região. Peça orçamento pelo WhatsApp.",
  alternates: { canonical: "/seguranca-eletronica" },
};

const [cameras, ...others] = securityServices;
const icons: Record<string, typeof Bell> = {
  interfones: Bell,
  "controle-de-acesso": KeyRound,
  "alarme-de-intrusao": Siren,
  "alarme-de-incendio": Flame,
};

const steps = [
  { title: "Avaliação", text: "Entendemos o imóvel, o que precisa ser protegido e quem usa o espaço." },
  { title: "Proposta", text: "Você recebe os equipamentos sugeridos, a instalação e o valor antes de decidir." },
  { title: "Agendamento", text: "Combinamos a data e o horário que menos atrapalham sua rotina." },
  { title: "Instalação", text: "Instalamos os equipamentos, passamos os cabos e testamos o funcionamento." },
  { title: "Configuração e orientação", text: "Configuramos o acesso, inclusive pelo celular quando aplicável, e mostramos como usar." },
];

const faq = [
  {
    q: "O orçamento pode incluir os equipamentos?",
    a: "Sim. A proposta pode incluir os equipamentos e a instalação, ou só a instalação, se você já tiver os equipamentos.",
  },
  {
    q: "Dá para aproveitar equipamentos que já tenho?",
    a: "Na avaliação verificamos se as câmeras, o gravador ou a central atuais funcionam bem e são compatíveis. O que puder ser aproveitado entra na proposta.",
  },
  {
    q: "Consigo ver as câmeras pelo celular?",
    a: "Sim, quando o gravador ou as câmeras têm acesso remoto e o local tem internet. Nesse caso configuramos o aplicativo e mostramos como usar.",
  },
  {
    q: "Quais regiões vocês atendem?",
    a: `${siteConfig.coverage.onsite}. Informe o bairro no orçamento para confirmarmos o atendimento.`,
  },
];

export default function SegurancaPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Segurança eletrônica" }]}
        title="Instalação de câmeras e segurança eletrônica"
        lead={`Câmeras, interfones, alarmes e controle de acesso para comércios, escritórios e residências em ${siteConfig.coverage.onsite}.`}
        image={photos.seguranca}
      >
        <div className="hero-actions">
          <WhatsAppLink className="btn btn-whatsapp" message={messages.security} service="seguranca-eletronica" location="hero-seguranca">
            <WhatsAppIcon /> Pedir orçamento de segurança
          </WhatsAppLink>
          <a className="btn btn-ghost" href="#solucoes">Ver soluções</a>
        </div>
      </PageHero>

      <section className="section" id="solucoes" aria-labelledby="solucoes-titulo" data-hide-float="">
        <div className="wrap">
          <SectionHead
            id="solucoes-titulo"
            title="Soluções de segurança"
            lead="Escolha o que seu imóvel precisa. Cada solução pode ser contratada sozinha ou em conjunto."
          />

          <article className="feature-card" id={cameras.id} aria-labelledby="cameras-titulo">
            <div className="feature-card-media">
              <Photo image={photos.cftv} sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div className="feature-card-body">
              <h3 id="cameras-titulo">{cameras.name}</h3>
              <p>{cameras.forWhom}</p>
              <p className="muted">{cameras.quote}</p>
              <WhatsAppLink className="btn btn-primary" message={cameras.message} service="seguranca-eletronica" plan={cameras.id} location="solucao-seguranca">
                <WhatsAppIcon /> Pedir orçamento de câmeras
              </WhatsAppLink>
            </div>
          </article>

          <div className="solution-grid">
            {others.map((s) => {
              const Icon = icons[s.id];
              return (
                <article key={s.id} id={s.id} className="solution-card" aria-labelledby={`${s.id}-titulo`}>
                  <span className="row-icon"><Icon size={22} aria-hidden="true" /></span>
                  <h3 id={`${s.id}-titulo`}>{s.name}</h3>
                  <p>{s.forWhom}</p>
                  <p className="muted">{s.quote}</p>
                  <WhatsAppLink
                    className="text-link"
                    message={s.message}
                    service="seguranca-eletronica"
                    plan={s.id}
                    location="solucao-seguranca"
                    ariaLabel={`Pedir orçamento de ${s.name.toLowerCase()} pelo WhatsApp`}
                  >
                    <WhatsAppIcon size={18} /> <span>Pedir orçamento</span>
                  </WhatsAppLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="como-funciona" aria-labelledby="instalacao-titulo">
        <div className="wrap">
          <SectionHead id="instalacao-titulo" title="Como funciona a instalação" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="duvidas" aria-labelledby="duvidas-titulo">
        <div className="wrap faq-wrap">
          <SectionHead id="duvidas-titulo" title="Dúvidas frequentes" />
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-quote" id="orcamento" aria-labelledby="orcamento-titulo" data-hide-float="">
        <div className="wrap quote-layout">
          <div>
            <h2 id="orcamento-titulo">Peça seu orçamento</h2>
            <p>Responda três perguntas e envie o resumo pelo WhatsApp. Se preferir, fale direto com a AtuaTI.</p>
            <WhatsAppLink className="btn btn-ghost" message={messages.security} service="seguranca-eletronica" location="orcamento-seguranca">
              <WhatsAppIcon /> Falar direto no WhatsApp
            </WhatsAppLink>
          </div>
          <SecurityQuote />
        </div>
      </section>
    </>
  );
}
