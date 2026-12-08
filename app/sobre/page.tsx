import type { Metadata } from "next";
import { Headphones, ServerCog, Wrench } from "lucide-react";
import { Breadcrumb, ContactBand, Photo, SectionHead, photos } from "@/components/site/blocks";
import { differentials } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A AtuaTI apoia pequenas empresas que dependem de tecnologia, mas não querem manter um departamento interno de TI: sites, marketing, suporte de TI e segurança eletrônica.",
  alternates: { canonical: "/sobre" },
};

const icons = [Headphones, Wrench, ServerCog];

export default function SobrePage() {
  return (
    <>
      <section className="hero hero-compact" data-enter="">
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumb items={[{ label: "Sobre" }]} />
          <h1>Sobre</h1>
          <p className="hero-lead">Tecnologia próxima, responsável e alinhada ao negócio.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="historia-titulo">
        <div className="wrap split">
          <div>
            <SectionHead id="historia-titulo" title="Quem somos" />
            <div className="prose">
              <p>
                A AtuaTI nasceu para apoiar pequenas empresas que dependem de tecnologia, mas ainda não precisam — ou não querem — manter
                um departamento interno de TI.
              </p>
              <p>
                Unimos experiência em infraestrutura, cloud, segurança e suporte para entregar soluções práticas, explicar cada decisão
                com clareza e construir uma relação de longo prazo.
              </p>
              <p>Hoje também criamos sites e campanhas para ajudar essas empresas a atrair clientes.</p>
            </div>
          </div>
          <div className="split-media">
            <Photo image={photos.serviceDesk} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="diferenciais-titulo">
        <div className="wrap">
          <SectionHead id="diferenciais-titulo" title="Como trabalhamos" />
          <ul className="trust-grid">
            {differentials.map((d, i) => {
              const Icon = icons[i];
              return (
                <li key={d.title}>
                  <Icon size={26} aria-hidden="true" />
                  <span><strong>{d.title}</strong>{d.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
