import type { Metadata } from "next";
import { Check, Search, Store } from "lucide-react";
import { ContactBand, PageHero, SectionHead, TextLink, photos } from "@/components/site/blocks";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { services } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Gestão de tráfego pago para pequenas empresas",
  description:
    "Anúncios no Google, Instagram e Facebook planejados, configurados e acompanhados pela AtuaTI. Verba dos anúncios e valor da gestão apresentados separadamente.",
  alternates: { canonical: services.ads.href },
};

const steps = [
  { title: "Entender o objetivo", text: "Conversamos sobre o que você vende, onde atende e que tipo de contato quer receber." },
  { title: "Planejar a campanha", text: "Escolhemos onde anunciar, para quem, com qual mensagem e com qual verba mensal." },
  { title: "Configurar os anúncios", text: "Criamos as campanhas, os textos e o caminho até o WhatsApp ou a página de destino." },
  { title: "Acompanhar os contatos", text: "Olhamos quantas pessoas clicaram e chamaram, e o que elas procuravam." },
  { title: "Ajustar conforme os dados", text: "Mudamos público, palavras e mensagens com base no que os números mostram." },
];

export default function TrafegoPagoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Nossos serviços", href: "/servicos" }, { label: "Sites e marketing", href: "/sites-e-marketing" }, { label: services.ads.name }]}
        title={services.ads.name}
        lead="Anúncios no Google Ads e no Meta Ads (Instagram e Facebook) para levar quem procura o seu serviço até o seu WhatsApp."
        image={photos.sites}
      >
        <div className="hero-actions">
          <WhatsAppLink className="btn btn-whatsapp" message={messages.ads} service={services.ads.id} location="hero">
            <WhatsAppIcon /> Pedir orçamento para meus anúncios
          </WhatsAppLink>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="etapas-titulo">
        <div className="wrap">
          <SectionHead id="etapas-titulo" kicker="Como trabalhamos" title="Cinco etapas da gestão de anúncios" />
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

      <section className="section section-tint" aria-labelledby="exemplos-titulo">
        <div className="wrap">
          <SectionHead id="exemplos-titulo" kicker="Exemplos" title="Onde cada tipo de anúncio faz sentido" />
          <div className="offer-grid offer-grid-2">
            <article className="offer-card" id="google-ads">
              <span className="offer-icon"><Search size={24} aria-hidden="true" /></span>
              <h3>Google Ads: empresa de serviços</h3>
              <p>
                Uma assistência técnica aparece no Google para quem pesquisa “conserto de notebook perto de mim”. A pessoa já tem a
                necessidade e chama no WhatsApp.
              </p>
            </article>
            <article className="offer-card" id="meta-ads">
              <span className="offer-icon"><Store size={24} aria-hidden="true" /></span>
              <h3>Meta Ads: comércio no Instagram e no Facebook</h3>
              <p>
                Uma loja divulga a oferta da semana para pessoas do bairro. Também dá para impulsionar uma publicação que já foi bem
                recebida pelos seguidores.
              </p>
            </article>
          </div>
          <div className="note">
            <h3>Quando entra uma página de destino</h3>
            <p>
              Se a campanha leva para uma oferta específica, com detalhes que não cabem no anúncio, incluímos uma landing page na
              proposta. Quando o objetivo é só iniciar a conversa, o anúncio pode levar direto ao WhatsApp.
            </p>
            <TextLink href={`${services.sites.href}#landing-page`}>Ver criação de landing pages</TextLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="custos-titulo">
        <div className="wrap split split-text">
          <SectionHead
            id="custos-titulo"
            kicker="Investimento"
            title="Valor de mídia e valor de gestão são separados"
            lead="Você sabe exatamente para onde vai cada parte do investimento."
          />
          <ul className="cost-list">
            <li>
              <Check size={20} aria-hidden="true" />
              <span><strong>Valor de mídia.</strong> A verba dos anúncios, paga direto ao Google Ads ou ao Meta Ads. Você define o valor mensal e pode mudá-lo.</span>
            </li>
            <li>
              <Check size={20} aria-hidden="true" />
              <span><strong>Valor de gestão.</strong> Planejamento, configuração, acompanhamento e ajustes feitos pela AtuaTI, conforme a proposta.</span>
            </li>
          </ul>
        </div>
      </section>

      <ContactBand
        title="Vamos planejar seus anúncios?"
        text="Conte o que você vende e onde atende. Respondemos com uma proposta de campanha."
        message={messages.ads}
        service={services.ads.id}
        label="Pedir orçamento para meus anúncios"
      />
    </>
  );
}
