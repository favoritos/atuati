import type { Metadata } from "next";
import { ClipboardList, Headphones, ListChecks } from "lucide-react";
import { ContactBand, PageHero, SectionHead, TextLink, photos } from "@/components/site/blocks";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { INCLUSO, NAO_INCLUSO, planCriteria, plans, services } from "@/lib/catalog";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Service Desk e planos de suporte de TI",
  description:
    "Planos mensais de Service Desk para pequenas empresas: Essencial, Equipe e Gerenciado. Compare o que cada um inclui e consulte pelo WhatsApp.",
  alternates: { canonical: services.serviceDesk.href },
};

const how = [
  { icon: Headphones, title: "Um canal para pedir ajuda", text: "Sua equipe chama a AtuaTI sempre pelo mesmo canal, sem procurar quem pode resolver." },
  { icon: ClipboardList, title: "Cada problema registrado", text: "Todo pedido vira um chamado, com o que aconteceu e o que foi feito." },
  { icon: ListChecks, title: "Atendimento acompanhado", text: "Você sabe o que está aberto, o que foi resolvido e o que se repete." },
];

function valueClass(v: string) {
  if (v === INCLUSO) return "v-yes";
  if (v === NAO_INCLUSO) return "v-no";
  return "v-maybe";
}

export default function ServiceDeskPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Nossos serviços", href: "/servicos" }, { label: "Suporte de TI", href: "/suporte-de-ti" }, { label: services.serviceDesk.name }]}
        title="Service Desk e planos de suporte de TI"
        lead="Você contrata um canal para sua equipe pedir ajuda, registrar problemas e acompanhar o atendimento de TI, com uma mensalidade combinada."
        image={photos.serviceDesk}
      >
        <div className="hero-actions">
          <a className="btn btn-primary" href="#planos">Comparar os planos</a>
          <WhatsAppLink className="btn btn-ghost" message={messages.serviceDesk} service={services.serviceDesk.id} location="hero">
            <WhatsAppIcon /> Falar sobre suporte mensal
          </WhatsAppLink>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="como-titulo">
        <div className="wrap">
          <SectionHead id="como-titulo" kicker="O que você contrata" title="Como funciona o Service Desk da AtuaTI" />
          <div className="offer-grid offer-grid-3">
            {how.map(({ icon: Icon, title, text }) => (
              <article key={title} className="offer-card">
                <span className="offer-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="planos" aria-labelledby="planos-titulo" data-hide-float="">
        <div className="wrap">
          <SectionHead
            id="planos-titulo"
            kicker="Planos mensais"
            title="Compare os planos Essencial, Equipe e Gerenciado"
            lead="Os valores dependem do número de usuários, de equipamentos e de visitas. Por isso cada plano é fechado numa proposta."
          />
          <div className="plans">
            {plans.map((plan) => (
              <article key={plan.id} id={`plano-${plan.id}`} className="plan" aria-labelledby={`plano-${plan.id}-nome`}>
                <div className="plan-head">
                  <h3 id={`plano-${plan.id}-nome`}>{plan.name}</h3>
                  <p>{plan.forWhom}</p>
                </div>
                <div className="plan-price">
                  <span>Valor mensal</span>
                  <strong>{plan.price}</strong>
                </div>
                <div className="plan-block">
                  <h4>O que está incluso</h4>
                  <ul>
                    {plan.includes.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
                <dl className="plan-criteria">
                  {planCriteria.map((c) => (
                    <div key={c.id} className="crit">
                      <dt>{c.label}</dt>
                      <dd className={valueClass(plan.criteria[c.id])}>{plan.criteria[c.id]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="plan-block plan-proposal">
                  <h4>Definido na proposta</h4>
                  <ul>
                    {plan.onProposal.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
                <div className="plan-cta">
                  <WhatsAppLink
                    className="btn btn-block btn-primary"
                    message={plan.message}
                    service={services.serviceDesk.id}
                    plan={plan.id}
                    location="plano"
                  >
                    <WhatsAppIcon /> {plan.cta}
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
          <div className="plans-foot">
            <TextLink href={services.managedIt.href}>Também preciso de servidores, redes e backup</TextLink>
            <TextLink href={services.support.href}>Preciso apenas de um atendimento avulso</TextLink>
          </div>
        </div>
      </section>

      <ContactBand
        title="Não sabe qual plano escolher?"
        text="Conte quantas pessoas trabalham na empresa e o que mais dá problema hoje. Indicamos o plano mais adequado."
        message={messages.serviceDesk}
        service={services.serviceDesk.id}
        label="Falar sobre suporte mensal"
      />
    </>
  );
}
