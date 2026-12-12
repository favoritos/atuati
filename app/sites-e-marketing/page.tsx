import type { Metadata } from "next";
import { ArrowRight, Check, Globe, LayoutTemplate, MapPin, MessageCircle, Users } from "lucide-react";
import { ChoiceCards, ContactBand, PageHero, SectionHead, TextLink, photos } from "@/components/site/blocks";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { services, sitePrices } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sites e marketing para pequenas empresas",
  description:
    "Criação de sites e landing pages, Perfil da Empresa no Google, redes sociais integradas ao WhatsApp e gestão de tráfego pago para pequenas empresas.",
  alternates: { canonical: "/sites-e-marketing" },
};

const siteOffers = [
  { id: "site-institucional", icon: Globe, title: "Site profissional", text: "Explica seus serviços, mostra onde você atende e recebe contatos pelo WhatsApp. Inclui o Perfil da Empresa no Google." },
  { id: "landing-page", icon: LayoutTemplate, title: "Landing page", text: "Uma página focada numa campanha ou oferta, com um único pedido de contato." },
];

const presenceOffers = [
  { id: "perfil-no-google", icon: MapPin, title: "Perfil da Empresa no Google", text: "Criação ou organização do perfil que aparece na busca e no Maps: horário, endereço, fotos e serviços." },
  { id: "redes-sociais", icon: Users, title: "Instagram e Facebook comerciais", text: "Configuração dos perfis comerciais com dados de contato, descrição e categorias corretas." },
  { id: "canais-whatsapp", icon: MessageCircle, title: "Canais ligados ao WhatsApp", text: "Botões do site, do perfil no Google e das redes levando para a mesma conversa." },
];

export default function SitesMarketingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Nossos serviços", href: "/servicos" }, { label: "Sites e marketing" }]}
        title="Sites e marketing para pequenas empresas"
        lead="Sua empresa encontrada no Google, com um site claro e anúncios que levam clientes até o seu WhatsApp."
        image={photos.sites}
      >
        <ChoiceCards
          choices={[
            { label: "Quero criar ou melhorar meu site", text: `Site + Perfil da Empresa no Google a partir de ${sitePrices.professional}, landing page a partir de ${sitePrices.landing}`, href: services.sites.href },
            { label: "Quero anunciar minha empresa", text: "Gestão de tráfego pago no Google, Instagram e Facebook", href: services.ads.href },
          ]}
        />
      </PageHero>

      <section className="section" id={services.sites.id} aria-labelledby="sites-titulo">
        <div className="wrap">
          <SectionHead
            id="sites-titulo"
            kicker="Sites"
            title={services.sites.name}
            lead="Páginas rápidas, fáceis de ler no celular e com o caminho do orçamento sempre à vista."
          />
          <div className="offer-grid offer-grid-2">
            {siteOffers.map(({ id, icon: Icon, title, text }) => (
              <article key={title} id={id} className="offer-card">
                <span className="offer-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <WhatsAppLink className="btn btn-primary" message={messages.sites} service={services.sites.id} location="secao-sites">
              <WhatsAppIcon /> Pedir orçamento de site
            </WhatsAppLink>
            <WhatsAppLink className="btn btn-secondary" message={messages.landing} service="landing-page" location="secao-sites">
              Pedir orçamento de landing page
            </WhatsAppLink>
          </div>
          <div className="note note-link">
            <p>
              <strong>Site profissional + Perfil da Empresa no Google a partir de {sitePrices.professional} e landing page a partir de {sitePrices.landing}.</strong>{" "}
              Veja o que cada formato inclui, os custos de domínio e hospedagem e um projeto que criamos.
            </p>
            <TextLink href={services.sites.href}>Ver preços e detalhes da criação de sites</TextLink>
          </div>
        </div>
      </section>

      <section className="section section-tint" id={services.presence.id} aria-labelledby="presenca-titulo">
        <div className="wrap">
          <SectionHead
            id="presenca-titulo"
            kicker="Presença digital"
            title={services.presence.name}
            lead="Quem procura sua empresa encontra as mesmas informações no Google, no Instagram, no Facebook e no site."
          />
          <div className="offer-grid offer-grid-3">
            {presenceOffers.map(({ id, icon: Icon, title, text }) => (
              <article key={title} id={id} className="offer-card">
                <span className="offer-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <WhatsAppLink className="btn btn-primary" message={messages.presence} service={services.presence.id} location="secao-presenca">
              <WhatsAppIcon /> Pedir orçamento de presença digital
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section" id="site-google-whatsapp" aria-labelledby="pacote-titulo">
        <div className="wrap">
          <div className="bundle">
            <div>
              <p className="kicker">Solução conjunta</p>
              <h2 id="pacote-titulo">Site + Perfil da Empresa no Google + WhatsApp</h2>
              <p className="section-lead">
                Para quem está começando ou quer organizar tudo de uma vez. Você recebe os três canais prontos e conversando entre si.
              </p>
              <ul className="check-list">
                <li><Check size={20} aria-hidden="true" /><span>Site institucional com seus serviços, área de atendimento e botão de WhatsApp.</span></li>
                <li><Check size={20} aria-hidden="true" /><span>Perfil da Empresa no Google criado ou revisado, com link para o site.</span></li>
                <li><Check size={20} aria-hidden="true" /><span>WhatsApp ligado ao site e ao perfil, com mensagem inicial pronta.</span></li>
              </ul>
            </div>
            <div className="bundle-actions">
              <WhatsAppLink className="btn btn-whatsapp btn-block" message={messages.bundle} service="site-google-whatsapp" location="pacote">
                <WhatsAppIcon /> Pedir a solução conjunta
              </WhatsAppLink>
              <p>Prefere contratar só uma parte?</p>
              <WhatsAppLink className="btn btn-secondary btn-block" message={messages.sites} service={services.sites.id} location="pacote">
                Só o site
              </WhatsAppLink>
              <WhatsAppLink className="btn btn-secondary btn-block" message={messages.presence} service={services.presence.id} location="pacote">
                Só o Perfil no Google e as redes
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="anuncios-titulo">
        <div className="wrap split split-text">
          <SectionHead
            id="anuncios-titulo"
            kicker="Anúncios"
            title={services.ads.name}
            lead="Planejamos, configuramos e acompanhamos campanhas no Google, no Instagram e no Facebook."
          />
          <div className="actions actions-end">
            <TextLink href={services.ads.href}>Ver como funciona a gestão de anúncios</TextLink>
            <WhatsAppLink className="btn btn-primary" message={messages.ads} service={services.ads.id} location="secao-anuncios">
              Pedir orçamento para meus anúncios <ArrowRight size={18} aria-hidden="true" />
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
