import Link from "next/link";

/** Logotipo em texto da AtuaTI (o mesmo do site atual). Sempre volta para a home. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link className={`brand brand-${tone}`} href="/" aria-label="AtuaTI, voltar para a página inicial">
      <span>Atua</span>
      <strong>TI</strong>
      <i aria-hidden="true" />
    </Link>
  );
}
