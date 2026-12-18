import type { Metadata } from "next";
import { BadgeCheck, Check, ChevronRight, ClipboardList, DatabaseBackup, Headphones, Mail, PackageCheck, Phone, ServerCog, Wifi, type LucideIcon } from "lucide-react";
import { ContactBand, PageHero, SectionHead, TextLink, photos } from "@/components/site/blocks";
import { PhoneLink, WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { managedItPrices, processSteps, services } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { managedItPath, messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Suporte e gestão de TI para empresas",
  description:
    `Suporte de TI só para empresas, com gestão de servidores Windows e Linux, redes, backup e Microsoft 365. A partir de ${managedItPrices.perComputer} por computador/mês. São Paulo e região, e remoto.`,
  alternates: { canonical: managedItPath },
};

const wa = { message: messages.managedIt, service: services.managedIt.id };

const scope: { id?: string; icon: LucideIcon; title: string; text: string }[] = [
  { icon: Headphones, title: "Suporte para a equipe", text: "Um canal para pedir ajuda com computadores, programas, impressoras, e-mails e acessos." },
  { id: "servidores", icon: ServerCog, title: "Servidores Windows e Linux", text: "Configuração, atualizações, usuários, permissões e acompanhamento de servidores no local ou na nuvem." },
  { icon: Wifi, title: "Redes e infraestrutura", text: "Wi-Fi, roteadores, cabeamento e organização dos equipamentos que mantêm a empresa conectada." },
  { icon: DatabaseBackup, title: "Backup", text: "Cópias automáticas dos arquivos importantes e testes para confirmar que dá para recuperar." },
  { icon: Mail, title: "Microsoft 365 e Google Workspace", text: "E-mails da empresa, contas, permissões e entrada ou saída de funcionários." },
  { icon: ClipboardList, title: "Gestão de TI", text: "Inventário dos equipamentos, contato com fornecedores e planejamento do que precisa melhorar." },
];

const included = [
  "Canal para a equipe abrir chamados",
  "Suporte remoto sem limite de chamados, de segunda a sexta, das 8h às 18h",
  "Ajuda com programas, e-mails, acessos e impressoras",
  "Atualizações programadas",
  "Registro do que foi pedido e do que foi feito",
];

const extra = [
  "Plantão 24 horas para urgências",
  "Gestão de servidores e backup",
  "Visitas presenciais",
  "Conserto, formatação, peças e equipamentos",
  "Licenças e projetos de infraestrutura",
];

const faq = [
  {
    q: "Quanto custa o suporte de TI por mês?",
    a: `A partir de ${managedItPrices.perComputer} por computador, com mínimo de ${managedItPrices.minimum} por mês. Servidores, visitas e plantão 24 horas entram na proposta, conforme o que sua empresa precisa.`,
  },
  {
    q: "Tem limite de chamados?",
    a: "Não. A equipe pode pedir ajuda remota quantas vezes precisar, de segunda a sexta, das 8h às 18h. Visitas, consertos, formatação e peças são combinados à parte, sempre com a sua aprovação antes.",
  },
  {
    q: "E se o mesmo computador der problema toda semana?",
    a: "Investigamos a causa e explicamos o que resolve de vez. Se for defeito do equipamento, indicamos o conserto ou a troca. Sem esse reparo, novos chamados pelo mesmo defeito deixam de fazer parte da mensalidade.",
  },
  {
    q: "Como funciona o atendimento 24 horas?",
    a: "É um plantão contratado junto com a mensalidade. Com ele, você chama a qualquer hora quando algo para a empresa, como servidor ou sistema fora do ar. O prazo de resposta e o que conta como urgência ficam escritos na proposta.",
  },
  { q: "Vocês cuidam de servidor Windows e Linux?", a: "Sim, tanto do servidor que fica na empresa quanto do que está na nuvem. Primeiro avaliamos como ele está hoje e depois definimos o que precisa de acompanhamento." },
  { q: "Já tenho um técnico ou uma equipe de TI. Dá para contratar?", a: "Sim. Podemos cuidar só de uma parte, como servidores, backup ou plantão, e deixar o dia a dia com a sua equipe." },
  { q: "Vocês atendem pessoa física?", a: "Não. Este serviço é exclusivo para empresas." },
];

export default function GestaoTiPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Suporte de TI", href: "/suporte-de-ti" }, { label: services.managedIt.name }]}
        title="Suporte e gestão de TI para empresas"
        lead="Cuidamos dos computadores, servidores, redes e backup da sua empresa, com mensalidade fixa, um só contato e plantão 24 horas para quem precisa."
        image={photos.serviceDesk}
      >
        <div className="hero-actions">
          <WhatsAppLink className="btn btn-whatsapp" {...wa} location="hero">
            <WhatsAppIcon /> Pedir proposta
          </WhatsAppLink>
          <a className="hero-link" href="#precos">
            Ver preço e o que inclui <ChevronRight size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="hero-notes">
          <span><BadgeCheck size={16} aria-hidden="true" /> A partir de {managedItPrices.perComputer} por computador/mês</span>
          <span><BadgeCheck size={16} aria-hidden="true" /> Remoto e presencial</span>
          <span><BadgeCheck size={16} aria-hidden="true" /> Exclusivo para empresas</span>
        </p>
      </PageHero>

      <section className="section" id="servicos" aria-labelledby="servicos-titulo">
        <div className="wrap">
          <SectionHead
            id="servicos-titulo"
            kicker="O que cuidamos"
            title="A TI da sua empresa com um só responsável"
            lead="Você escolhe o que precisa: só o suporte da equipe, só os servidores ou tudo junto."
          />
          <div className="offer-grid offer-grid-3">
            {scope.map(({ id, icon: Icon, title, text }) => (
              <article key={title} id={id} className="offer-card">
                <span className="offer-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="precos" aria-labelledby="precos-titulo">
        <div className="wrap">
          <div className="split split-top">
            <div>
              <SectionHead id="precos-titulo" kicker="Preço" title="Quanto custa por mês" />
              <p className="price managed-price"><small>a partir de</small> {managedItPrices.perComputer} <span>por computador/mês</span></p>
              <p className="price-text">
                Mínimo de {managedItPrices.minimum} por mês. O valor final depende do número de computadores, dos servidores e das visitas, e
                fica fechado na proposta.
              </p>
              <WhatsAppLink className="btn btn-whatsapp" {...wa} location="precos">
                <WhatsAppIcon /> Calcular para minha empresa
              </WhatsAppLink>
              <div className="actions">
                <TextLink href={`${services.serviceDesk.href}#planos`}>Comparar os planos de Service Desk</TextLink>
              </div>
            </div>
            <div className="scope-card">
              <h3><PackageCheck size={22} aria-hidden="true" /> O que entra na mensalidade</h3>
              <ul className="check-list">
                {included.map((t) => (
                  <li key={t}><Check size={20} aria-hidden="true" /><span>{t}</span></li>
                ))}
              </ul>
              <div className="scope-col">
                <h4>Combinado à parte, na proposta</h4>
                <ul>
                  {extra.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="como-funciona" aria-labelledby="processo-titulo">
        <div className="wrap">
          <SectionHead
            id="processo-titulo"
            kicker="Como funciona"
            title="Da primeira conversa ao acompanhamento"
            lead="À frente da AtuaTI, Guilherme de Oliveira Santos tem mais de seis anos de atuação em infraestrutura, cloud e operações de TI."
          />
          <ol className="steps steps-4">
            {processSteps.map(({ title, text }, i) => (
              <li key={title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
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

      <ContactBand
        title="Vamos cuidar da TI da sua empresa?"
        text="Conte quantos computadores e servidores vocês têm e o que mais dá problema hoje."
        message={messages.managedIt}
        service={services.managedIt.id}
        label="Pedir proposta pelo WhatsApp"
      >
        <PhoneLink className="btn btn-ghost" service={services.managedIt.id} location="fechamento">
          <Phone size={18} aria-hidden="true" /> Ligar {siteConfig.phone.display}
        </PhoneLink>
      </ContactBand>
    </>
  );
}
