import type { Metadata } from "next";
import { ArrowUpRight, CalendarClock, Check, ChevronRight, MessagesSquare, Phone } from "lucide-react";
import { Breadcrumb, ContactBand, Photo, SectionHead } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { sitePrices } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages, siteCampaignPath } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Landing page profissional por ${sitePrices.landing}`,
  description:
    `Landing page profissional por ${sitePrices.landing} pronta em até 7 dias após o envio dos textos e das fotos. Site profissional + Perfil da Empresa no Google a partir de ${sitePrices.professional}, com 90 dias de suporte. Atendimento online em todo o Brasil.`,
  alternates: { canonical: siteCampaignPath },
};

/** Contato geral da campanha (fechamento); cada pacote tem o próprio botão e a própria mensagem. */
const wa = { message: messages.siteCampaign, service: "criacao-de-sites" };
const waLanding = {
  message: `Olá! Vim pelo site da AtuaTI e tenho interesse na landing page de ${sitePrices.landing}. Quero divulgar um serviço da minha empresa.`,
  service: "landing-page",
};
/** Botão dos modelos: pede uma landing page como as mostradas. */
const waModels = {
  message: `Olá! Vi os modelos no site da AtuaTI e gostaria de uma landing page para o meu negócio, no valor de ${sitePrices.landing}.`,
  service: "landing-page",
};
const waProfessional = {
  message: `Olá! Vim pelo site da AtuaTI e tenho interesse no site profissional + Perfil da Empresa no Google, a partir de ${sitePrices.professional}.`,
  service: "site-profissional",
};

const dimudancaUrl = "https://dimudanca.com.br/";

/** Capturas do site da DiMudança feitas em dez/2026. */
const shots = {
  desktop: {
    src: "/images/dimudanca-site-1200.webp",
    alt: "Primeira tela do site da DiMudança: Mudanças e carretos com proteção para seus móveis, região de atendimento e botões de orçamento",
    width: 1200,
    height: 750,
  },
  quote: {
    src: "/images/dimudanca-orcamento-700.webp",
    srcSet: "/images/dimudanca-orcamento-700.webp 700w, /images/dimudanca-orcamento-1400.webp 1400w",
    alt: "Orçamento detalhado do site da DiMudança: etapa 1 de 4, Monte sua lista, com geladeira, sofá, cama de casal e guarda-roupa marcados",
    width: 700,
    height: 618,
  },
};

/** Modelos criados pela AtuaTI para demonstração: os negócios são fictícios e a página avisa isso. */
const models = [
  { id: "barbearia", title: "Barbearia", text: "Para o cliente escolher o serviço e agendar.", alt: "Modelo de landing page para barbearia, com foto de um corte, título Corte e barba com hora marcada e botão Agendar horário" },
  { id: "confeitaria", title: "Confeitaria", text: "Para receber encomendas de bolos e doces.", alt: "Modelo de landing page para confeitaria, com foto de um bolo de chocolate, título Bolos feitos para a sua festa e botão Encomendar meu bolo" },
  { id: "limpeza", title: "Limpeza de sofás", text: "Para receber fotos e pedidos de orçamento.", alt: "Modelo de landing page para limpeza de sofás, com foto de uma sala, título Limpeza de sofás na sua casa e botão Pedir orçamento" },
];

/** Benefícios exibidos abaixo do preço do site profissional. */
const benefits = ["Layout para aprovação", "Emissão de nota fiscal", "90 dias de suporte incluído"];

/** O que o pacote de site profissional + Perfil da Empresa no Google inclui. */
const receive = [
  {
    title: "Seu site profissional",
    items: [
      "Até quatro páginas para apresentar a empresa, os serviços e a área de atendimento.",
      "Layout alinhado à marca, apresentado para aprovação antes da publicação.",
      "Site adaptado para celular, com botão de WhatsApp e formulário quando previsto na proposta.",
      "Até duas rodadas de ajustes antes da publicação.",
    ],
  },
  {
    title: "Publicação e Perfil no Google",
    items: [
      "Publicação do site e configuração do domínio e da hospedagem conforme a proposta.",
      "Criação do Perfil da Empresa no Google para negócios elegíveis ou revisão do perfil existente.",
      "Organização de categoria, serviços, horários, área de atendimento, fotos fornecidas e contatos disponíveis.",
      "Orientação na verificação do perfil, quando solicitada pelo Google.",
    ],
  },
  {
    title: "Suporte após a entrega",
    items: [
      "Durante os 90 dias após a publicação, nossa equipe tira dúvidas sobre o site e corrige falhas relacionadas ao que foi entregue, sem custo adicional.",
      "Você tem um contato da AtuaTI pelo WhatsApp para encaminhar dúvidas e avisar se algo falhar.",
      "Novas páginas, funcionalidades e manutenção contínua podem ser orçadas separadamente.",
    ],
  },
];

/** O que a landing page de preço fechado inclui. */
const landing = {
  items: [
    "Uma página para divulgar uma oferta ou serviço",
    "Layout adaptado para celular",
    "Botão de WhatsApp",
    "Uma rodada de ajustes",
    "Publicação após aprovação",
    "Emissão de nota fiscal",
    "Pagamento por Pix ou cartão",
  ],
};

/** Prazo da landing page, contado a partir do recebimento dos textos e das fotos. */
const landingDeadline = "até 7 dias";

/** Previsão de publicação do site institucional (site profissional + Perfil da Empresa no Google). */
const siteDeadline = "2 a 4 semanas";

const steps = [
  {
    title: "Entendemos seu negócio",
    text: "Conversamos sobre os serviços que você quer divulgar, analisamos referências do seu segmento e definimos a estrutura do site: o que apresentar primeiro e como o visitante pode pedir um orçamento.",
  },
  {
    title: "Você vê e aprova o layout",
    text: "Apresentamos a primeira versão para você conferir como a empresa será apresentada. Sua pessoa de contato na AtuaTI reúne o feedback e acompanha os ajustes previstos na proposta.",
  },
  {
    title: "Testamos e colocamos o site no ar",
    text: "Depois da aprovação, desenvolvemos a versão final, testamos no celular e conferimos o caminho até o WhatsApp. Você dá o aval final e a equipe publica o site.",
  },
];

const faq = [
  {
    q: "Em quanto tempo meu site fica pronto?",
    a: `No site profissional, a previsão para colocar seu site no ar é de ${siteDeadline}. O prazo começa quando você aprova a proposta e nos envia as informações combinadas sobre a empresa, como o logo, as fotos e os serviços que quer divulgar. A landing page fica pronta em ${landingDeadline} após o envio dos textos e das fotos.`,
  },
  {
    q: "O que preciso enviar para a landing page?",
    a: "Os textos e as fotos do serviço que você quer divulgar. Se você precisar de redação, ela é orçada à parte.",
  },
  {
    q: "Quantos ajustes posso pedir?",
    a: "A landing page inclui uma rodada de ajustes. O site profissional inclui até duas rodadas de ajustes antes da publicação. Nos dois pacotes, a publicação acontece depois da sua aprovação.",
  },
  {
    q: "Tenho suporte depois que o site for publicado?",
    a: "No site profissional, sim: o pacote inclui 90 dias de suporte após a publicação para dúvidas sobre o site e correção de falhas relacionadas ao que foi entregue. Na landing page, o suporte após a publicação é combinado na proposta. Se você precisar acrescentar páginas, funcionalidades ou contratar manutenção contínua, a gente monta uma proposta à parte.",
  },
  {
    q: "Já tenho um domínio. Posso usar?",
    a: "Sim. Se você já tem domínio, podemos aproveitar o endereço atual.",
  },
  {
    q: "Como funciona a hospedagem?",
    a: "Domínio e hospedagem são orçados à parte, conforme o que sua empresa já tem. As condições aparecem na proposta.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Você pode pagar por Pix ou cartão. As condições aparecem na proposta.",
  },
  {
    q: "Vocês emitem nota fiscal?",
    a: "Sim. A AtuaTI emite nota fiscal pelos serviços contratados.",
  },
];

function BrowserBar({ address }: { address: string }) {
  return (
    <div className="browser-bar" aria-hidden="true">
      <span /><span /><span />
      <em>{address}</em>
    </div>
  );
}

export default function CriacaoDeSitesPage() {
  return (
    <>
      <section className="hero hero-inner campaign-hero" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <Breadcrumb items={[{ label: "Nossos serviços", href: "/servicos" }, { label: "Sites e marketing", href: "/sites-e-marketing" }, { label: "Criação de sites" }]} />
            <p className="eyebrow"><span aria-hidden="true" />Criação de sites profissionais</p>
            <h1>Landing page profissional por {sitePrices.landing}</h1>
            <div className="campaign-lead">
              <p className="hero-lead">
                Uma página para apresentar seu serviço e receber pedidos de orçamento pelo WhatsApp. Pronta em {landingDeadline} após o
                envio dos textos e das fotos. Atendimento online em todo o Brasil.
              </p>
            </div>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-whatsapp" {...waLanding} location="hero-campanha" adsConversion>
                <WhatsAppIcon /> Quero minha landing page
              </WhatsAppLink>
              <a className="hero-link" href="#landing-page">
                Ver o que está incluso <ChevronRight size={17} aria-hidden="true" />
              </a>
              <a className="hero-link" href="#modelos">
                Ver modelos <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
            <a className="hero-alt" href="#site-profissional">
              <span>Precisa de um site completo?</span>
              <strong>Site profissional + Perfil da Empresa no Google a partir de {sitePrices.professional}</strong>
              <ChevronRight size={17} aria-hidden="true" />
            </a>
          </div>
          <figure className="hero-figure">
            <a className="browser-frame hero-preview" href="#projeto-dimudanca" aria-label="dimudanca.com.br: ver o projeto da DiMudança nesta página">
              <BrowserBar address="dimudanca.com.br" />
              <Photo image={shots.desktop} sizes="(max-width: 900px) 100vw, 46vw" priority />
            </a>
            <figcaption className="hero-caption">DiMudança · Projeto personalizado da AtuaTI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-tint" id="precos" aria-labelledby="precos-titulo">
        <div className="wrap">
          <SectionHead id="precos-titulo" title="O que está incluso" />

          <article className="price-card landing-offer" id="landing-page" aria-labelledby="landing-page-titulo">
            <div>
              <h3 id="landing-page-titulo">Landing page</h3>
              <p className="price">{sitePrices.landing}</p>
              <p className="offer-deadline landing-deadline"><CalendarClock size={18} aria-hidden="true" /> Pronta em {landingDeadline}</p>
              <p className="price-text">Uma página para divulgar uma oferta ou serviço e receber pedidos de orçamento pelo WhatsApp.</p>
              <WhatsAppLink className="btn btn-whatsapp" {...waLanding} location="precos-landing" adsConversion>
                <WhatsAppIcon /> Quero minha landing page
              </WhatsAppLink>
            </div>
            <div>
              <ul className="check-list">
                {landing.items.map((it) => (
                  <li key={it}><Check size={18} aria-hidden="true" /><span>{it}</span></li>
                ))}
              </ul>
              <p className="landing-terms">
                O prazo começa quando você envia os textos e as fotos. Redação, integrações, domínio e hospedagem são tratados à parte, conforme a proposta.
              </p>
            </div>
          </article>

          <a className="full-site-link" href="#site-profissional">
            <span>Precisa de mais páginas?</span>
            <strong>Site profissional + Perfil da Empresa no Google a partir de {sitePrices.professional}</strong>
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section" id="modelos" aria-labelledby="modelos-titulo">
        <div className="wrap">
          <SectionHead id="modelos-titulo" title="Modelos de landing page" lead="Criamos estes exemplos para você ver como a sua página pode ficar. Os negócios são fictícios; cores, textos e fotos mudam conforme a sua empresa." />
          <ul className="model-grid">
            {models.map((m) => (
              <li key={m.id}>
                <div className="case-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                  <img src={`/images/modelo-${m.id}-390.webp`} srcSet={`/images/modelo-${m.id}-390.webp 390w, /images/modelo-${m.id}-780.webp 780w`} sizes="280px" alt={m.alt} width={390} height={780} loading="lazy" decoding="async" />
                </div>
                <p className="project-label">Modelo demonstrativo</p>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
          <div className="actions">
            <WhatsAppLink className="btn btn-whatsapp" {...waModels} location="modelos">
              <WhatsAppIcon /> Quero uma página assim
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="projeto-dimudanca" aria-labelledby="destaque-titulo">
        <div className="wrap">
          <SectionHead id="destaque-titulo" title="Projeto real: DiMudança" />
          <article className="feature-case" aria-labelledby="dimudanca-titulo">
            <div className="feature-case-top">
              <figure className="browser-frame feature-shot">
                <BrowserBar address="dimudanca.com.br · orçamento detalhado" />
                {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                <img src={shots.quote.src} srcSet={shots.quote.srcSet} sizes="(max-width: 900px) 100vw, 600px" alt={shots.quote.alt} width={shots.quote.width} height={shots.quote.height} loading="lazy" decoding="async" />
              </figure>
              <div className="feature-case-body">
                <p className="project-label">Exemplo de projeto da AtuaTI</p>
                <h3 id="dimudanca-titulo">DiMudança — Carretos e mudanças</h3>
                <p>
                  Criamos o site com um orçamento detalhado: o visitante seleciona os móveis por cômodo, informa os endereços e a data e
                  abre o WhatsApp com o pedido pronto.
                </p>
                <p className="case-scope">
                  Escopo deste projeto: site com orçamento detalhado por cômodo, definido em proposta própria para a DiMudança.
                </p>
                <a className="btn btn-secondary" href={dimudancaUrl} target="_blank" rel="noopener noreferrer">
                  Ver o site da DiMudança <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section" aria-label="Site profissional">
        <div className="wrap">
          <article className="package" id="site-profissional" aria-labelledby="site-profissional-titulo">
            <div className="package-head">
              <div>
                <h3 id="site-profissional-titulo">Site profissional + Perfil da Empresa no Google</h3>
                <p className="price"><small>a partir de</small> {sitePrices.professional}</p>
                <p className="price-text">
                  Seu site profissional, seu Perfil da Empresa no Google configurado e a equipe à disposição nos primeiros 90 dias após a
                  publicação.
                </p>
              </div>
              <div className="package-meta">
                <p className="offer-deadline"><CalendarClock size={18} aria-hidden="true" /> Seu site no ar em {siteDeadline}, conforme o projeto.</p>
                <ul className="package-benefits">
                  {benefits.map((t) => (
                    <li key={t}><Check size={16} aria-hidden="true" />{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="receive-grid">
              {receive.map((r) => (
                <article key={r.title} className="receive-card" aria-labelledby={`${r.title}-t`.replace(/\W+/g, "-")}>
                  <h4 id={`${r.title}-t`.replace(/\W+/g, "-")}>{r.title}</h4>
                  <ul className="check-list">
                    {r.items.map((it) => (
                      <li key={it}><Check size={18} aria-hidden="true" /><span>{it}</span></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="actions">
              <WhatsAppLink className="btn btn-whatsapp" {...waProfessional} location="precos-site-profissional">
                <WhatsAppIcon /> Quero o site profissional
              </WhatsAppLink>
            </div>
          </article>

          <p className="addendum">Domínio e hospedagem são orçados à parte, conforme o que sua empresa já tem.</p>
          <p className="price-note">O Perfil da Empresa no Google faz parte do site profissional e pode ser cotado à parte para quem contrata a landing page.</p>
        </div>
      </section>

      <section className="section section-tint" id="como-trabalhamos" aria-labelledby="processo-titulo">
        <div className="wrap">
          <SectionHead
            id="processo-titulo"
            title="Você vê como o site vai ficar antes de ele ir ao ar."
            lead={`No site profissional, todo o processo leva de ${siteDeadline} até a publicação, conforme o projeto. A landing page fica pronta em ${landingDeadline} após o envio dos textos e das fotos. A verificação do Perfil da Empresa no Google segue o processo do próprio Google.`}
          />
          <ol className="team-steps team-steps-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="team-callout">
            <span className="offer-icon"><MessagesSquare size={24} aria-hidden="true" /></span>
            <div>
              <p className="team-callout-title">Uma equipe cuida do seu site. Você fala com uma só pessoa.</p>
              <p>Essa pessoa acompanha todo o projeto pelo WhatsApp, informa o andamento e centraliza as aprovações.</p>
            </div>
          </div>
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

      <ContactBand
        title="Qual serviço você quer divulgar primeiro?"
        text="Conte o que sua empresa faz, onde atende e qual serviço você quer destacar. A gente avalia o formato que faz sentido e envia uma proposta com o que está incluído, o valor e a previsão de entrega."
        message={wa.message}
        service={wa.service}
        label="Conversar sobre meu site pelo WhatsApp"
      >
        <PhoneLink className="btn btn-ghost" service="criacao-de-sites" location="fechamento">
          <Phone size={18} aria-hidden="true" /> Ligar {siteConfig.phone.display}
        </PhoneLink>
      </ContactBand>
    </>
  );
}
