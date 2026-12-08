import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { messages } from "@/lib/whatsapp";
import { WhatsAppIcon, WhatsAppLink } from "./whatsapp-link";

type Img = { src: string; alt: string; width: number; height: number };

/** Monta srcset a partir das versões 720 e 1200 geradas em /public/images. */
export function Photo({ image, sizes, priority, className }: { image: Img; sizes: string; priority?: boolean; className?: string }) {
  const base = image.src.replace(/-\d+\.webp$/, "");
  return (
    // eslint-disable-next-line @next/next/no-img-element -- imagens já otimizadas em WebP com srcset; next/image não é necessário aqui.
    <img
      className={className}
      src={`${base}-1200.webp`}
      srcSet={`${base}-720.webp 720w, ${base}-1200.webp 1200w`}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export const photos = {
  serviceDesk: { src: "/images/service-desk-escritorio-1200.webp", alt: "Equipe trabalhando em computadores num escritório", width: 1200, height: 795 },
  sites: { src: "/images/sites-marketing-1200.webp", alt: "Notebook e celular com gráficos de acompanhamento sobre uma mesa de madeira", width: 1200, height: 800 },
  cftv: { src: "/images/cftv-camera-1200.webp", alt: "Câmera de segurança com antenas instalada na parede", width: 1200, height: 800 },
  seguranca: { src: "/images/seguranca-camera-1200.webp", alt: "Câmera de segurança instalada no alto de uma parede", width: 1200, height: 800 },
  suporte: { src: "/images/suporte-ti-1200.webp", alt: "Profissional usando o notebook em um pequeno escritório", width: 1200, height: 800 },
} satisfies Record<string, Img>;

export type Crumb = { label: string; href?: string };

/** Trilha de navegação para quem chega direto numa página interna (ex.: anúncio). */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Você está em" className="breadcrumb">
      <ol>
        <li><Link href="/">Início</Link></li>
        {items.map((c) => (
          <li key={c.label}>
            <ChevronRight size={14} aria-hidden="true" />
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Abertura escura das páginas internas: texto à esquerda, foto à direita. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead: string;
  image: Img;
  children?: ReactNode;
}) {
  return (
    <section className="hero hero-inner" data-enter="">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <Breadcrumb items={crumbs} />
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="hero-lead">{lead}</p>
          {children}
        </div>
        <div className="hero-media">
          <Photo image={image} sizes="(max-width: 900px) 100vw, 50vw" priority />
        </div>
      </div>
    </section>
  );
}

/** Duas escolhas logo no início de uma página de área. */
export function ChoiceCards({ choices }: { choices: { label: string; text: string; href: string }[] }) {
  return (
    <div className="choice-grid">
      {choices.map((c) => (
        <Link key={c.href} href={c.href} className="choice-card">
          <span className="choice-label">{c.label}</span>
          <span className="choice-text">{c.text}</span>
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

export function SectionHead({ kicker, title, lead, id }: { kicker?: string; title: string; lead?: string; id?: string }) {
  return (
    <div className="section-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      <span>{children}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

/** Fechamento das páginas: caminho direto para o WhatsApp. */
export function ContactBand({
  title = "Como podemos ajudar sua empresa?",
  text = "Conte em poucas palavras o que você precisa. Respondemos pelo WhatsApp com o próximo passo.",
  message = messages.general,
  service = "geral",
  label = "Pedir orçamento pelo WhatsApp",
  children,
}: {
  title?: string;
  text?: string;
  message?: string;
  service?: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <section className="contact-band" id="contato" data-hide-float="" aria-labelledby="contato-titulo">
      <div className="wrap contact-inner">
        <div>
          <h2 id="contato-titulo">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="contact-actions">
          <WhatsAppLink className="btn btn-whatsapp" message={message} service={service} location="fechamento">
            <WhatsAppIcon /> {label}
          </WhatsAppLink>
          {children}
        </div>
      </div>
    </section>
  );
}
