import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessagesSquare, Phone } from "lucide-react";
import { Breadcrumb, ContactBand, Photo, SectionHead } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { services, sitePrices } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages } from "@/lib/whatsapp";

const path = "/sites-e-marketing/criacao-de-sites";

export const metadata: Metadata = {
  title: "Criação de sites para pequenas empresas",
  description:
    `Site para sua empresa a partir de ${sitePrices.institutional} e landing page a partir de ${sitePrices.landing}. A AtuaTI organiza seus serviços e trabalhos, mostra o layout para você aprovar e publica o site. Orçamento pelo WhatsApp.`,
  alternates: { canonical: path },
};

/** Todos os botões comerciais desta página abrem o WhatsApp com a mensagem da campanha. */
const wa = { message: messages.siteCampaign, service: "criacao-de-sites" };

const dimudanca = {
  url: "https://dimudanca.com.br/",
  desktop: {
    src: "/images/dimudanca-site-1200.webp",
    alt: "Primeira tela do site da DiMudança: título Carretos e mudanças em São Paulo, região atendida e botões de orçamento pelo WhatsApp e por ligação",
    width: 1200,
    height: 750,
  },
};

/** Ofertas na ordem da primeira tela: o site é a oferta principal. */
const offers = [
  { id: "site-institucional", name: "Site para sua empresa", price: sitePrices.institutional },
  { id: "landing-page", name: "Landing page para divulgar um serviço", price: sitePrices.landing },
];

/** Cada decisão aponta para o trecho do site da DiMudança que a mostra (capturas no celular). */
const decisions = [
  {
    img: "abertura",
    title: "O título já diz o que a empresa faz e onde atende.",
    text: "“Carretos e mudanças em São Paulo”, com a região e as rotas para outros estados logo abaixo.",
    alt: "Abertura do site da DiMudança no celular: título Carretos e mudanças em São Paulo, região atendida e botões de WhatsApp e ligação",
  },
  {
    img: "servicos",
    title: "Serviços organizados por necessidade.",
    text: "Quem precisa levar um móvel encontra os pequenos carretos; quem planeja uma mudança completa encontra as mudanças residenciais e comerciais.",
    alt: "Seção de serviços do site da DiMudança: De um único móvel à sua mudança completa, com os cards Mudanças residenciais e Pequenos carretos",
  },
  {
    img: "lista",
    title: "Contato na primeira tela e um caminho para detalhar.",
    text: "WhatsApp e telefone aparecem logo na abertura. Quem precisa detalhar a mudança monta a lista do que será transportado e envia pelo WhatsApp.",
    alt: "Seção Monte sua lista para o orçamento do site da DiMudança, com os botões Montar minha lista e Prefiro pedir pelo WhatsApp",
  },
];

const steps = [
  {
    title: "Entendemos o que o cliente precisa saber",
    text: "Conversamos com você e analisamos referências do seu segmento. A partir disso, recomendamos quais serviços destacar, quais dúvidas responder na página e como encaminhar o visitante para o orçamento.",
  },
  {
    title: "Mostramos a primeira versão",
    text: "Você vê a proposta de layout, diz o que precisa mudar e aprova a direção. É a hora de conferir se o site apresenta a empresa do jeito que você quer.",
  },
  {
    title: "Desenvolvemos, testamos e publicamos",
    text: "Depois dos ajustes previstos, testamos a versão para celular e colocamos o site no ar com a sua aprovação.",
  },
];

const formats = [
  {
    id: "site-institucional",
    name: "Site institucional",
    price: sitePrices.institutional,
    text: "Para apresentar sua empresa a quem chega por indicação, pelo Google ou pelas redes sociais.",
    items: [
      "Até quatro páginas",
      "Versão para celular",
      "Botão de WhatsApp",
      "Formulário, quando previsto na proposta",
      "Publicação",
      "Até duas rodadas de ajustes",
    ],
  },
  {
    id: "landing-page",
    name: "Landing page",
    price: sitePrices.landing,
    text: "Para divulgar um serviço específico, como mudanças residenciais ou instalação de câmeras.",
    items: [
      "Uma página dedicada à oferta",
      "Informações que ajudam o cliente a decidir",
      "Botão de contato",
      "Teste no celular",
      "Publicação após a sua aprovação",
    ],
  },
];

const faq = [
  {
    q: "O que preciso enviar para começar?",
    a: "O nome e a logo da empresa, os serviços que você quer divulgar, a região de atendimento, os contatos e, se tiver, fotos dos trabalhos realizados. Na primeira conversa, indicamos o que mais ajuda o visitante a decidir.",
  },
  {
    q: "Posso aproveitar o domínio que já tenho?",
    a: "Sim. Se a empresa já tem um domínio, o site pode ser publicado nele. Se ainda não tem, o registro entra na conversa da proposta.",
  },
  {
    q: "Qual é o prazo?",
    a: "A previsão de entrega vem na proposta, de acordo com o formato e o escopo. A primeira versão do layout é apresentada antes do desenvolvimento, para você aprovar a direção.",
  },
  {
    q: "Como funcionam os ajustes?",
    a: "O site institucional inclui até duas rodadas de ajustes. Na landing page, os ajustes previstos são definidos na proposta. Em todos os casos, o site só vai ao ar depois da sua aprovação.",
  },
  {
    q: "E a hospedagem?",
    a: "Hospedagem e manutenção são detalhadas na proposta, de acordo com o que sua empresa precisa depois da publicação.",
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
            <p className="eyebrow"><span aria-hidden="true" />Criação de sites para pequenas empresas</p>
            <h1>Um site profissional, pensado para o jeito que sua empresa vende</h1>
            <div className="campaign-lead">
              <p className="hero-lead">
                Quem chega pelo Google, por um anúncio ou por indicação precisa entender por que contratar você. A AtuaTI organiza
                seus serviços, seus trabalhos realizados e suas informações de atendimento em um site que ajuda o visitante a decidir
                e facilita o pedido de orçamento pelo WhatsApp.
              </p>
              <p className="hero-lead">Antes de publicar, você vê o layout, dá seu feedback e aprova a versão final.</p>
            </div>
            <ul className="hero-prices" aria-label="Preços">
              {offers.map((o) => (
                <li key={o.id}>
                  <a href={`#${o.id}`}>
                    <span>{o.name}</span>
                    <strong><small>a partir de</small> {o.price}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-whatsapp" {...wa} location="hero-campanha">
                <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
              </WhatsAppLink>
              <a className="hero-link" href="#projeto-dimudanca">
                Ver o projeto da DiMudança <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="browser-frame hero-preview" href="#projeto-dimudanca" aria-label="dimudanca.com.br: ver o projeto da DiMudança nesta página">
            <BrowserBar address="dimudanca.com.br" />
            <Photo image={dimudanca.desktop} sizes="(max-width: 900px) 100vw, 46vw" priority />
          </a>
        </div>
      </section>

      <section className="section" id="projeto-dimudanca" aria-labelledby="dimudanca-titulo">
        <div className="wrap">
          <div className="case-intro">
            <div>
              <p className="project-label">Projeto real</p>
              <h2 id="dimudanca-titulo">DiMudança: carretos e mudanças em São Paulo</h2>
            </div>
            <div>
              <p>
                Quem precisa contratar uma mudança quer saber se a empresa leva o que precisa, se atende a rota e como pedir um
                orçamento. Na DiMudança, essas perguntas orientaram a estrutura do site.
              </p>
              <a className="btn btn-secondary" href={dimudanca.url} target="_blank" rel="noopener noreferrer">
                Ver o site da DiMudança <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
          <ol className="case-decisions">
            {decisions.map((d, i) => (
              <li key={d.img}>
                <div className="case-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                  <img
                    src={`/images/dimudanca-${d.img}-390.webp`}
                    srcSet={`/images/dimudanca-${d.img}-390.webp 390w, /images/dimudanca-${d.img}-780.webp 780w`}
                    sizes="(max-width: 640px) 80vw, 300px"
                    alt={d.alt}
                    width={390}
                    height={630}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint" id="como-trabalhamos" aria-labelledby="processo-titulo">
        <div className="wrap">
          <SectionHead id="processo-titulo" title="Você vê seu site tomar forma antes de ele ir ao ar" />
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
              <p>
                Do primeiro contato à publicação, essa pessoa informa o andamento, reúne o seu feedback e avisa quando há algo para
                revisar ou aprovar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="precos" aria-labelledby="precos-titulo">
        <div className="wrap">
          <SectionHead id="precos-titulo" title="O que está incluído em cada formato" />
          <div className="price-grid">
            {formats.map((f) => (
              <article key={f.id} id={f.id} className="price-card" aria-labelledby={`${f.id}-titulo`}>
                <h3 id={`${f.id}-titulo`}>{f.name}</h3>
                <p className="price"><small>a partir de</small> {f.price}</p>
                <p className="price-text">{f.text}</p>
                <ul className="check-list">
                  {f.items.map((it) => (
                    <li key={it}><Check size={18} aria-hidden="true" /><span>{it}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="price-note">
            O valor final depende do escopo. Domínio, hospedagem, manutenção, prazo e forma de pagamento são detalhados na proposta.
          </p>
          <div className="actions">
            <WhatsAppLink className="btn btn-whatsapp" {...wa} location="precos">
              <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="duvidas" aria-labelledby="duvidas-titulo">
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
        <div className="wrap" id="opcionais">
          <div className="note note-link complement">
            <p>
              <strong>Complementos:</strong> o site pode entrar na mesma proposta que o Perfil da Empresa no Google e a gestão de
              anúncios.
            </p>
            <div className="complement-links">
              <Link className="text-link" href="/sites-e-marketing#perfil-no-google">
                <span>Perfil da Empresa no Google</span> <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="text-link" href={services.ads.href}>
                <span>Gestão de anúncios</span> <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactBand
        title="Vamos conversar sobre o site da sua empresa?"
        text="Conte o que sua empresa faz e qual serviço quer divulgar. Com essas informações, podemos indicar o formato mais adequado e preparar uma proposta com o escopo, o valor e a previsão de entrega."
        message={wa.message}
        service={wa.service}
        label="Conversar pelo WhatsApp"
      >
        <PhoneLink className="btn btn-ghost" service="criacao-de-sites" location="fechamento">
          <Phone size={18} aria-hidden="true" /> Ligar {siteConfig.phone.display}
        </PhoneLink>
      </ContactBand>
    </>
  );
}
