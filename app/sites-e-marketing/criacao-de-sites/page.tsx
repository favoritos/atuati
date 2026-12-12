import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MapPin, Megaphone, Phone } from "lucide-react";
import { Breadcrumb, ContactBand, Photo, SectionHead } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { services, sitePrices } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages } from "@/lib/whatsapp";

const path = "/sites-e-marketing/criacao-de-sites";

export const metadata: Metadata = {
  title: "Criação de sites para pequenas empresas",
  description:
    `Landing page a partir de ${sitePrices.landing} e site institucional a partir de ${sitePrices.institutional}. A AtuaTI pesquisa seu segmento, cria o site e acompanha você até a publicação. Orçamento pelo WhatsApp.`,
  alternates: { canonical: path },
};

/** Todos os botões comerciais desta página abrem o WhatsApp com a mensagem da campanha. */
const wa = { message: messages.siteCampaign, service: "criacao-de-sites" };

const dimudanca = {
  url: "https://dimudanca.com.br/",
  desktop: { src: "/images/dimudanca-site-1200.webp", alt: "Primeira tela do site da DiMudança: título Carretos e mudanças em São Paulo, região atendida e botões de orçamento pelo WhatsApp e por ligação", width: 1200, height: 750 },
};

const formats = [
  {
    id: "landing-page",
    name: "Landing page",
    price: sitePrices.landing,
    text: "Uma página para divulgar um serviço específico ou receber quem vem de um anúncio. Apresenta a oferta, as informações que ajudam o visitante a decidir e um caminho direto para o WhatsApp.",
    items: [
      "Uma página focada em um serviço ou campanha",
      "Oferta, informações para decidir e botão de WhatsApp",
      "Pesquisa objetiva de referências do seu serviço",
      "Versão para celular testada antes da publicação",
      "Publicação após a sua aprovação",
    ],
  },
  {
    id: "site-institucional",
    name: "Site institucional",
    price: sitePrices.institutional,
    text: "Até quatro páginas, como Início, Sobre, Serviços e Contato, para apresentar a empresa por completo.",
    items: [
      "Até quatro páginas, como Início, Sobre, Serviços e Contato",
      "Adaptação para celular",
      "Botão de WhatsApp",
      "Formulário de orçamento, quando previsto no escopo",
      "Publicação",
      "Até duas rodadas de ajustes",
    ],
  },
];

const steps = [
  {
    title: "Pesquisa do segmento",
    text: "Entendemos o negócio, a região de atendimento e o que você quer divulgar. Analisamos como empresas do segmento apresentam serviços, mostram trabalhos e recebem pedidos de orçamento.",
    get: "Uma recomendação do que destacar, em que ordem e onde colocar o botão de contato.",
  },
  {
    title: "Proposta de layout",
    text: "A equipe apresenta uma primeira versão para você visualizar a estrutura, dar feedback e aprovar a direção.",
    get: "A estrutura do site para aprovar antes do desenvolvimento.",
  },
  {
    title: "Desenvolvimento e publicação",
    text: "A equipe cria o site, incorpora os ajustes previstos, testa a versão para celular e publica após a aprovação final.",
    get: "O site testado no celular e no ar depois do seu aval.",
  },
  {
    title: "Acompanhamento",
    text: "Do início à entrega, uma pessoa é o seu contato principal pelo WhatsApp. Ela informa o andamento nos marcos do projeto, reúne os feedbacks e confirma as aprovações.",
    get: "Um contato claro do primeiro dia até a publicação.",
  },
];

const decisions = [
  { title: "Serviço e região na primeira tela", text: "O título diz o que a empresa faz e onde atende. Logo abaixo, o texto explica as rotas para outros estados." },
  { title: "Orçamento sempre à mão", text: "WhatsApp e ligação aparecem na abertura, e cada serviço tem o próprio botão de orçamento." },
  { title: "Serviços separados por necessidade", text: "De um único móvel à mudança completa, o visitante encontra o serviço certo sem ler a página inteira." },
  { title: "Dúvidas respondidas antes do contato", text: "Avaliações de clientes, como funciona em quatro passos, área de atendimento e perguntas frequentes." },
];

const faq = [
  {
    q: "Qual a diferença entre landing page e site institucional?",
    a: "A landing page é uma página única, focada em um serviço ou em uma campanha, ideal para receber quem vem de um anúncio. O site institucional apresenta a empresa por completo, com até quatro páginas, como Início, Sobre, Serviços e Contato.",
  },
  {
    q: "O que preciso enviar para começar?",
    a: "O nome e a logo da empresa, os serviços que você quer divulgar, a região de atendimento, os contatos e, se tiver, fotos dos seus trabalhos. Se faltar algum texto, a equipe orienta o que escrever.",
  },
  {
    q: "Posso aproveitar meu domínio?",
    a: "Sim. Se você já tem um domínio, o site é publicado nele. Se ainda não tem, orientamos o registro. Os custos de domínio e hospedagem são detalhados na proposta.",
  },
  {
    q: "Quando vou ver a primeira versão e quando recebo a previsão de entrega?",
    a: "A previsão de entrega vem na proposta, de acordo com o escopo. A primeira versão do layout é apresentada depois da pesquisa do segmento, para você aprovar a direção antes do desenvolvimento.",
  },
  {
    q: "Como funcionam os ajustes, a hospedagem e a manutenção?",
    a: "O site institucional inclui até duas rodadas de ajustes. Na landing page, os ajustes previstos constam na proposta. Hospedagem, manutenção e suporte após a entrega também são detalhados na proposta.",
  },
  {
    q: "Posso contratar o Perfil da Empresa no Google ou anúncios junto com o site?",
    a: "Sim. Os dois serviços podem entrar na mesma proposta, para o site, o Perfil da Empresa no Google e os anúncios levarem à mesma conversa no WhatsApp.",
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
            <h1>Criação de sites para pequenas empresas</h1>
            <p className="hero-lead">
              Mostre o que sua empresa faz, onde atende e facilite o pedido de orçamento pelo WhatsApp. A AtuaTI pesquisa seu
              segmento, cria o site e acompanha você até a publicação.
            </p>
            <ul className="hero-prices" aria-label="Preços">
              {formats.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>
                    <span>{f.name}</span>
                    <strong><small>a partir de</small> {f.price}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-whatsapp" {...wa} location="hero-campanha">
                <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
              </WhatsAppLink>
              <a className="hero-link" href="#projeto-dimudanca">
                Ver um site que criamos <ChevronRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="browser-frame hero-preview" href="#projeto-dimudanca" aria-label="dimudanca.com.br: ver o projeto da DiMudança nesta página">
            <BrowserBar address="dimudanca.com.br" />
            <Photo image={dimudanca.desktop} sizes="(max-width: 900px) 100vw, 46vw" priority />
          </a>
        </div>
      </section>

      <section className="section" id="precos" aria-labelledby="precos-titulo">
        <div className="wrap">
          <SectionHead id="precos-titulo" title="O que cada formato inclui" lead="Escolha pelo objetivo: uma página para um serviço ou campanha, ou um site para apresentar a empresa inteira." />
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
            O valor final depende do escopo. Domínio, hospedagem, conteúdo adicional e manutenção são detalhados na proposta, assim
            como prazo, forma de pagamento e suporte após a entrega.
          </p>
          <div className="actions">
            <WhatsAppLink className="btn btn-whatsapp" {...wa} location="precos">
              <WhatsAppIcon /> Pedir orçamento pelo WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="como-trabalhamos" aria-labelledby="equipe-titulo">
        <div className="wrap">
          <SectionHead
            id="equipe-titulo"
            title="Uma equipe cuida do seu site. Você fala com uma só pessoa."
            lead="Pesquisa, desenvolvimento e acompanhamento são funções da equipe. Você recebe uma recomendação antes do layout e tem um contato claro até a publicação."
          />
          <ol className="team-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="step-get"><strong>Você recebe:</strong> {s.get}</p>
              </li>
            ))}
          </ol>
          <p className="price-note">
            Na landing page, a pesquisa é objetiva: reunimos referências de páginas do mesmo tipo de serviço. Análises mais amplas do
            segmento entram nos projetos que incluem esse escopo.
          </p>
        </div>
      </section>

      <section className="section" id="projetos" aria-labelledby="projetos-titulo">
        <div className="wrap">
          <SectionHead id="projetos-titulo" title="Veja como fica na prática" />

          <article className="project-card" id="projeto-dimudanca" aria-labelledby="dimudanca-titulo">
            <div className="project-media">
              <div className="phone-frame">
                {/* eslint-disable-next-line @next/next/no-img-element -- captura estática em WebP com srcset */}
                <img
                  src="/images/dimudanca-celular-390.webp"
                  srcSet="/images/dimudanca-celular-390.webp 390w, /images/dimudanca-celular-780.webp 780w"
                  sizes="(max-width: 640px) 70vw, 300px"
                  alt="Site da DiMudança no celular: logo, título Carretos e mudanças em São Paulo, região atendida e botões de orçamento"
                  width={390}
                  height={844}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="project-body">
              <p className="project-label">Projeto real</p>
              <h3 id="dimudanca-titulo">DiMudança: carretos e mudanças em São Paulo</h3>
              <p>
                O site foi organizado para quem precisa contratar um carreto ou uma mudança e quer pedir orçamento sem procurar.
                Estas foram as decisões de projeto:
              </p>
              <ul className="decision-list">
                {decisions.map((d) => (
                  <li key={d.title}>
                    <Check size={18} aria-hidden="true" />
                    <span><strong>{d.title}.</strong> {d.text}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-secondary" href={dimudanca.url} target="_blank" rel="noopener noreferrer">
                Ver site no ar <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (DiMudança, abre em nova aba)</span>
              </a>
            </div>
          </article>

          <article className="project-card project-demo" id="projeto-demonstrativo" aria-labelledby="demo-titulo">
            <div className="project-media">
              <div className="browser-frame demo-frame" role="img" aria-label="Prévia demonstrativa de uma landing page de instalação de câmeras, com título, regiões atendidas e botão de orçamento">
                <BrowserBar address="suainstaladora.example" />
                <div className="demo-page" aria-hidden="true">
                  <div className="demo-top"><b>Sua Instaladora</b><span>Pedir orçamento</span></div>
                  <div className="demo-hero">
                    <div>
                      <strong>Instalação de câmeras para casas e comércios</strong>
                      <p>Projeto, instalação e acesso pelo celular.</p>
                      <ul><li>Zona Leste</li><li>Zona Norte</li><li>Guarulhos</li></ul>
                      <span className="demo-btn">Pedir orçamento</span>
                    </div>
                    <Photo image={{ src: "/images/cftv-camera-720.webp", alt: "", width: 1200, height: 800 }} sizes="(max-width: 900px) 40vw, 220px" />
                  </div>
                  <div className="demo-steps"><span>1. Visita técnica</span><span>2. Proposta</span><span>3. Instalação</span></div>
                </div>
              </div>
            </div>
            <div className="project-body">
              <p className="project-label project-label-demo">Projeto demonstrativo</p>
              <h3 id="demo-titulo">Landing page para uma instaladora de câmeras</h3>
              <p>Exemplo de como uma landing page pode apresentar um serviço local.</p>
              <ul className="decision-list">
                <li><Check size={18} aria-hidden="true" /><span><strong>Um serviço só.</strong> A página fala da instalação de câmeras, sem dividir a atenção com outros assuntos.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><strong>Regiões logo abaixo do título.</strong> O visitante confirma na hora se é atendido.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><strong>Orçamento em destaque.</strong> O botão aparece no topo e se repete ao longo da página.</span></li>
              </ul>
            </div>
          </article>

          <div className="actions">
            <WhatsAppLink className="btn btn-whatsapp" {...wa} location="projetos">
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
      </section>

      <section className="section" id="opcionais" aria-labelledby="opcionais-titulo">
        <div className="wrap">
          <SectionHead id="opcionais-titulo" title="Serviços opcionais para somar ao site" />
          <div className="offer-grid offer-grid-2">
            <article className="offer-card">
              <span className="offer-icon"><MapPin size={24} aria-hidden="true" /></span>
              <h3>Perfil da Empresa no Google</h3>
              <p>Sua empresa na busca e no Maps, com horário, fotos, serviços e o link para o site.</p>
              <Link className="text-link" href="/sites-e-marketing#perfil-no-google">
                <span>Conhecer o Perfil da Empresa no Google</span> <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
            <article className="offer-card">
              <span className="offer-icon"><Megaphone size={24} aria-hidden="true" /></span>
              <h3>Gestão de anúncios</h3>
              <p>Campanhas no Google Ads e no Meta Ads levando quem procura o seu serviço até o site ou o WhatsApp.</p>
              <Link className="text-link" href={services.ads.href}>
                <span>Conhecer a gestão de anúncios</span> <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <ContactBand
        title="Vamos criar o site da sua empresa?"
        text="Conte o que sua empresa faz e onde atende. Respondemos pelo WhatsApp com os próximos passos para a proposta."
        message={wa.message}
        service={wa.service}
        label="Pedir orçamento pelo WhatsApp"
      >
        <PhoneLink className="btn btn-ghost" service="criacao-de-sites" location="fechamento">
          <Phone size={18} aria-hidden="true" /> Ligar {siteConfig.phone.display}
        </PhoneLink>
      </ContactBand>
    </>
  );
}
