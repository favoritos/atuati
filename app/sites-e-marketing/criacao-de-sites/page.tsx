import type { Metadata } from "next";
import { ArrowUpRight, Check, ChevronRight, MapPin, MessagesSquare, Phone } from "lucide-react";
import { Breadcrumb, ContactBand, Photo, SectionHead } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { sitePrices } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages, siteCampaignPath } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Criação de sites profissionais",
  description:
    `Site profissional com Perfil da Empresa no Google a partir de ${sitePrices.professional} pelo projeto e landing page a partir de ${sitePrices.landing}. Proposta por escrito, layout para aprovação e emissão de nota fiscal. Orçamento pelo WhatsApp.`,
  alternates: { canonical: siteCampaignPath },
};

/** Todos os botões comerciais desta página abrem o WhatsApp com a mensagem da campanha. */
const wa = { message: messages.siteCampaign, service: "criacao-de-sites" };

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
  mobile: {
    src: "/images/dimudanca-abertura-390.webp",
    srcSet: "/images/dimudanca-abertura-390.webp 390w, /images/dimudanca-abertura-780.webp 780w",
    alt: "Primeira tela do site da DiMudança no celular: Cuidado até o último item, embalagem profissional e São Paulo, Guarulhos, ABC e regiões",
    width: 390,
    height: 630,
  },
};

const trust = ["Proposta por escrito", "Layout para aprovação", "Emissão de nota fiscal"];

const formats = [
  {
    id: "site-profissional",
    name: "Site profissional + Perfil da Empresa no Google",
    price: sitePrices.professional,
    text: "Para apresentar a empresa, seus serviços e sua região de atendimento em um endereço próprio.",
    items: [
      "Até quatro páginas adaptadas para celular",
      "Organização das informações e dos materiais fornecidos por você",
      "Proposta de layout, até duas rodadas de ajustes e publicação",
      "Botão de WhatsApp e formulário de orçamento, quando previsto na proposta",
      "Perfil da Empresa no Google: criação para negócios elegíveis ou revisão do perfil existente",
      "Emissão de nota fiscal",
    ],
  },
  {
    id: "landing-page",
    name: "Landing page",
    price: sitePrices.landing,
    text: "Para divulgar um único serviço ou receber quem vem de uma campanha.",
    items: [
      "Uma página focada em uma oferta, com informações para ajudar o visitante a decidir",
      "Botão de WhatsApp e versão para celular",
      "Publicação após aprovação",
      "Emissão de nota fiscal",
    ],
  },
];

const steps = [
  {
    title: "Entendemos seu negócio",
    text: "Conversamos sobre o que você quer divulgar e analisamos referências do segmento. A partir disso, recomendamos o que destacar na página e como organizar o pedido de orçamento.",
  },
  {
    title: "Você revisa a primeira versão",
    text: "Apresentamos o layout para você conferir se representa bem a empresa, reunir seus ajustes e aprovar a proposta.",
  },
  {
    title: "Colocamos no ar",
    text: "Publicamos a versão aprovada, testamos o acesso pelo celular e configuramos o Perfil da Empresa no Google quando contratado.",
  },
];

const faq = [
  {
    q: "Qual é o prazo?",
    a: "A previsão de entrega vem na proposta, de acordo com o formato e o escopo. Antes da publicação, você vê o layout e aprova a versão final.",
  },
  {
    q: "Já tenho um domínio. Posso usar?",
    a: "Sim. Se a empresa já tem um domínio, o site pode ser publicado nele.",
  },
  {
    q: "Como funciona a hospedagem?",
    a: `A hospedagem custa ${sitePrices.hosting} e é cobrada à parte da criação do site. As condições de cobertura e renovação constam na proposta.`,
  },
  {
    q: "Quantos ajustes posso pedir?",
    a: "O site profissional inclui até duas rodadas de ajustes no layout. Na landing page, os ajustes previstos constam na proposta. Nos dois formatos, o site só vai ao ar depois da sua aprovação.",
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
            <h1>Seu negócio no Google. Seu site pronto para receber orçamentos.</h1>
            <div className="campaign-lead">
              <p className="hero-lead">
                Quando alguém recebe uma indicação, pesquisa sua empresa ou clica num anúncio, precisa entender o que você oferece e
                como contratar. A AtuaTI cria seu site, configura seu Perfil da Empresa no Google e organiza o caminho até o WhatsApp,
                para que pedir um orçamento seja simples.
              </p>
            </div>
            <a className="hero-offer" href="#site-profissional">
              <span>Site profissional + Perfil da Empresa no Google</span>
              <strong><small>a partir de</small> {sitePrices.professional} <small>pelo projeto</small></strong>
            </a>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-whatsapp" {...wa} location="hero-campanha">
                <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
              </WhatsAppLink>
              <a className="hero-link" href="#projeto-dimudanca">
                Ver um projeto na prática <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
            <ul className="trust-line" aria-label="Garantias da contratação">
              {trust.map((t) => (
                <li key={t}><Check size={16} aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
          <a className="browser-frame hero-preview" href="#projeto-dimudanca" aria-label="dimudanca.com.br: ver o projeto da DiMudança nesta página">
            <BrowserBar address="dimudanca.com.br" />
            <Photo image={shots.desktop} sizes="(max-width: 900px) 100vw, 46vw" priority />
          </a>
        </div>
      </section>

      <section className="section" id="projeto-dimudanca" aria-labelledby="destaque-titulo">
        <div className="wrap">
          <SectionHead id="destaque-titulo" title="Projeto em destaque" />
          <article className="feature-case" aria-labelledby="dimudanca-titulo">
            <div className="feature-case-top">
              <figure className="browser-frame feature-shot">
                <BrowserBar address="dimudanca.com.br · orçamento detalhado" />
                {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                <img src={shots.quote.src} srcSet={shots.quote.srcSet} sizes="(max-width: 900px) 100vw, 600px" alt={shots.quote.alt} width={shots.quote.width} height={shots.quote.height} loading="lazy" decoding="async" />
              </figure>
              <div className="feature-case-body">
                <p className="project-label">Projeto real</p>
                <h3 id="dimudanca-titulo">DiMudança — Carretos e mudanças</h3>
                <p>
                  Uma mudança começa com várias perguntas: o que vai ser transportado, de onde sai, para onde vai e se o acesso tem
                  escada ou elevador. Para a DiMudança, criamos um orçamento que organiza essas informações antes do primeiro contato.
                </p>
                <p>
                  O visitante seleciona os móveis por cômodo, informa os endereços, a data e os serviços de que precisa. No fim, abre o
                  WhatsApp com o pedido já estruturado.
                </p>
                <a className="btn btn-secondary" href={dimudancaUrl} target="_blank" rel="noopener noreferrer">
                  Ver o site da DiMudança <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>
            <div className="feature-case-more">
              <div className="case-shot">
                {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                <img src={shots.mobile.src} srcSet={shots.mobile.srcSet} sizes="280px" alt={shots.mobile.alt} width={shots.mobile.width} height={shots.mobile.height} loading="lazy" decoding="async" />
              </div>
              <ul className="feature-decisions">
                <li>
                  <span className="offer-icon"><Check size={22} aria-hidden="true" /></span>
                  <div>
                    <h4>Cuidado com os móveis logo na abertura</h4>
                    <p>A primeira tela destaca a proteção dos móveis e a embalagem profissional, do carregamento à entrega.</p>
                  </div>
                </li>
                <li>
                  <span className="offer-icon"><MapPin size={22} aria-hidden="true" /></span>
                  <div>
                    <h4>Região de atendimento à vista</h4>
                    <p>Antes de rolar a página, o visitante já sabe que a empresa atende São Paulo, Guarulhos, o ABC e arredores.</p>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tint" id="precos" aria-labelledby="precos-titulo">
        <div className="wrap">
          <SectionHead id="precos-titulo" title="Dois formatos, com o escopo definido" />
          <div className="price-grid">
            {formats.map((f, i) => (
              <article key={f.id} id={f.id} className={`price-card${i === 0 ? " price-card-main" : ""}`} aria-labelledby={`${f.id}-titulo`}>
                <h3 id={`${f.id}-titulo`}>{f.name}</h3>
                <p className="price"><small>a partir de</small> {f.price}</p>
                <p className="price-text">{f.text}</p>
                <ul className="check-list">
                  {f.items.map((it) => (
                    <li key={it}><Check size={18} aria-hidden="true" /><span>{it}</span></li>
                  ))}
                </ul>
                {i === 0 && (
                  <div className="gbp-box">
                    <p className="gbp-title"><MapPin size={18} aria-hidden="true" /> Perfil da Empresa no Google</p>
                    <p>Organizamos o perfil para melhorar suas chances de ser encontrado quando alguém procura pelos seus serviços na região.</p>
                    <p>
                      Configuramos categoria, serviços, horários, área de atendimento, fotos fornecidas e links disponíveis, e orientamos
                      você durante a verificação, quando o Google solicitar.
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="price-note">
            Os valores de entrada valem para o escopo descrito. Redação completa, páginas extras, integrações e manutenção podem ser
            orçadas à parte. O Perfil da Empresa no Google faz parte da oferta de {sitePrices.professional} e pode ser cotado
            separadamente para quem contrata uma landing page.
          </p>
          <div className="actions">
            <WhatsAppLink className="btn btn-whatsapp" {...wa} location="precos">
              <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section" id="custos" aria-labelledby="custos-titulo">
        <div className="wrap">
          <SectionHead
            id="custos-titulo"
            title="Criação, domínio e hospedagem"
            lead="A criação do site é paga uma vez, pelo projeto. Domínio e hospedagem são custos para manter o site no ar e aparecem separados."
          />
          <div className="cost-layout">
            <ul className="cost-list">
              <li>
                <div>
                  <h3>Criação do site</h3>
                  <p>Pagamento pelo projeto, conforme o formato escolhido.</p>
                </div>
                <p className="cost-value">a partir de {sitePrices.landing}<span>pelo projeto</span></p>
              </li>
              <li>
                <div>
                  <h3>Domínio personalizado .com.br</h3>
                  <p>O endereço do site, como suaempresa.com.br.</p>
                </div>
                <p className="cost-value">{sitePrices.domainYear}<span>por ano</span></p>
              </li>
              <li>
                <div>
                  <h3>Hospedagem</h3>
                  <p>O servidor que mantém o site no ar.</p>
                </div>
                <p className="cost-value">{sitePrices.hosting}<span>cobrados à parte</span></p>
              </li>
            </ul>
            <div className="cost-total">
              <p className="cost-total-label">Para começar do zero com o site profissional</p>
              <p className="cost-total-value"><small>a partir de</small> {sitePrices.startTotal}</p>
              <ul>
                <li><span>Site profissional + Perfil da Empresa no Google</span><strong>{sitePrices.professional}</strong></li>
                <li><span>Domínio .com.br (primeiro ano)</span><strong>{sitePrices.domainYear}</strong></li>
                <li><span>Hospedagem</span><strong>{sitePrices.hosting}</strong></li>
              </ul>
              <p className="cost-total-note">Se a empresa já tem um domínio, ele pode ser usado e sai dessa soma.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="como-trabalhamos" aria-labelledby="processo-titulo">
        <div className="wrap">
          <SectionHead id="processo-titulo" title="Você vê como o site vai ficar antes de ele ir ao ar." />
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
