import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero hero-compact">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">Página não encontrada</p>
        <h1>Esta página não existe mais</h1>
        <p className="hero-lead">O endereço pode ter mudado. Escolha uma das áreas abaixo ou volte para o início.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/">Voltar para o início</Link>
          <Link className="btn btn-ghost" href="/contato">Falar com a AtuaTI</Link>
        </div>
      </div>
    </section>
  );
}

export const metadata = { title: "Página não encontrada", robots: { index: false } };
