import type { Metadata } from "next";
import { Cable, Check, Laptop, Monitor, PackageCheck, Printer, Wifi, Wrench, type LucideIcon } from "lucide-react";
import { ChoiceCards, ContactBand, PageHero, SectionHead, TextLink, photos } from "@/components/site/blocks";
import { WhatsAppIcon, WhatsAppLink } from "@/components/site/whatsapp-link";
import { processSteps, services } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Suporte de TI para pequenas empresas",
  description:
    "Suporte avulso remoto ou presencial, redes e Wi-Fi, instalação e atualização de sistemas empresariais e planos mensais de Service Desk.",
  alternates: { canonical: "/suporte-de-ti" },
};

const avulso: { id?: string; icon: LucideIcon; title: string; text: string }[] = [
  { icon: Monitor, title: "Suporte remoto ou presencial", text: "Resolvemos o problema por acesso remoto ou indo até a empresa." },
  { icon: Laptop, title: "Preparação de computadores", text: "Computador novo ou formatado pronto para uso, com programas e contas configurados." },
  { icon: Wrench, title: "Instalação de softwares", text: "Instalação e configuração dos programas que a equipe usa no dia a dia." },
  { id: "redes-e-wi-fi", icon: Wifi, title: "Diagnóstico de rede e Wi-Fi", text: "Internet caindo, sinal fraco ou lento: encontramos a causa e corrigimos." },
  { icon: Cable, title: "Roteadores e cabeamento", text: "Configuração de roteadores e organização ou instalação de cabos de rede." },
  { icon: Printer, title: "Impressoras e contas de usuários", text: "Impressoras na rede, e-mails e acessos de quem entra ou sai da equipe." },
];

const cases = [
  "Um escritório trocou os computadores e precisa instalar os programas, configurar os acessos e testar o uso com a equipe.",
  "Uma loja precisa atualizar o sistema de vendas e quer combinar a janela de manutenção e os testes antes de voltar a atender.",
  "Uma empresa precisa de alguém para acionar o fornecedor do sistema, acompanhar o chamado e validar o funcionamento com os usuários.",
];


export default function SuporteTiPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Nossos serviços", href: "/servicos" }, { label: "Suporte de TI" }]}
        title="Suporte de TI para pequenas empresas"
        lead="Computadores, sistemas e redes funcionando para a sua equipe trabalhar sem interrupção."
        image={photos.suporte}
      >
        <ChoiceCards
          choices={[
            { label: "Preciso resolver um problema", text: "Suporte avulso, remoto ou presencial", href: `#${services.support.id}` },
            { label: "Quero a TI da empresa cuidada todo mês", text: "Suporte, servidores, redes e backup", href: services.managedIt.href },
          ]}
        />
      </PageHero>

      <section className="section" id={services.support.id} aria-labelledby="avulso-titulo">
        <div className="wrap">
          <SectionHead
            id="avulso-titulo"
            kicker="Atendimento avulso"
            title={services.support.name}
            lead={`Para resolver uma falha, uma instalação ou um projeto específico. ${siteConfig.coverage.summary}`}
          />
          <div className="offer-grid offer-grid-3">
            {avulso.map(({ id, icon: Icon, title, text }) => (
              <article key={title} id={id} className="offer-card">
                <span className="offer-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <WhatsAppLink className="btn btn-primary" message={messages.support} service={services.support.id} location="secao-avulso">
              <WhatsAppIcon /> Pedir atendimento avulso
            </WhatsAppLink>
            <WhatsAppLink className="btn btn-secondary" message={messages.network} service="redes" location="secao-avulso">
              Pedir ajuda com a rede
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section section-tint" id={services.systems.id} aria-labelledby="sistemas-titulo">
        <div className="wrap">
          <div className="split split-top">
            <div>
              <SectionHead
                id="sistemas-titulo"
                kicker="Sistemas empresariais"
                title={services.systems.name}
                lead="Instalação, configuração e atualização assistida dos sistemas empresariais que sua empresa usa: vendas, gestão, emissão de notas e outros."
              />
              <h3 className="list-title">Situações em que ajudamos</h3>
              <ul className="check-list">
                {cases.map((c) => (
                  <li key={c}><Check size={20} aria-hidden="true" /><span>{c}</span></li>
                ))}
              </ul>
            </div>
            <div className="scope-card">
              <h3><PackageCheck size={22} aria-hidden="true" /> Quem faz o quê</h3>
              <div className="scope-col">
                <h4>A AtuaTI faz</h4>
                <ul>
                  <li>Prepara os computadores e instala o sistema</li>
                  <li>Configura acessos, impressoras e integrações locais</li>
                  <li>Combina a janela de manutenção com você</li>
                  <li>Aplica a atualização e testa com os usuários</li>
                  <li>Abre e acompanha o chamado com o fornecedor</li>
                </ul>
              </div>
              <div className="scope-col">
                <h4>Cabe ao fabricante do sistema</h4>
                <ul>
                  <li>Licenças e versões do produto</li>
                  <li>Correções no código do sistema</li>
                  <li>Customizações e regras específicas do software</li>
                </ul>
              </div>
              <WhatsAppLink className="btn btn-primary btn-block" message={messages.systems} service={services.systems.id} location="secao-sistemas">
                <WhatsAppIcon /> Pedir orçamento para meu sistema
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="como-funciona" aria-labelledby="processo-titulo">
        <div className="wrap">
          <SectionHead id="processo-titulo" kicker="Como funciona" title="Do primeiro contato ao problema resolvido" />
          <ol className="steps steps-4">
            {processSteps.map(({ title, text }, i) => (
              <li key={title}>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="actions">
            <TextLink href={services.serviceDesk.href}>Precisa de suporte todo mês? Conheça os planos de Service Desk</TextLink>
          </div>
        </div>
      </section>

      <ContactBand
        title="Qual é o problema de TI hoje?"
        text="Descreva o que está acontecendo. Indicamos se dá para resolver remotamente ou se é melhor uma visita."
        message={messages.support}
        service={services.support.id}
        label="Pedir atendimento pelo WhatsApp"
      />
    </>
  );
}
