"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { SolutionCategory } from "@/lib/catalog";

/**
 * Soluções por área: abas para escolher a área e um carrossel manual com os serviços.
 * Sem rolagem automática. Todos os cards ficam no HTML (as abas só escondem os painéis),
 * e o menu continua levando às mesmas páginas sem depender deste componente.
 */
export function SolutionsCarousel({ categories }: { categories: SolutionCategory[] }) {
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const trackRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const updateEdges = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    if (t.scrollLeft !== 0) t.scrollLeft = 0;
    updateEdges();
    // Um gesto do usuário (toque, trackpad) descarta o alvo pendente das setas.
    const clearTarget = () => { delete t.dataset.target; };
    t.addEventListener("scroll", updateEdges, { passive: true });
    t.addEventListener("scrollend", clearTarget);
    t.addEventListener("pointerdown", clearTarget);
    t.addEventListener("wheel", clearTarget, { passive: true });
    t.addEventListener("touchstart", clearTarget, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      t.removeEventListener("scroll", updateEdges);
      t.removeEventListener("scrollend", clearTarget);
      t.removeEventListener("pointerdown", clearTarget);
      t.removeEventListener("wheel", clearTarget);
      t.removeEventListener("touchstart", clearTarget);
      window.removeEventListener("resize", updateEdges);
    };
  }, [active, updateEdges]);

  function scroll(dir: 1 | -1) {
    const t = trackRef.current;
    if (!t) return;
    if ((dir === -1 && edges.start) || (dir === 1 && edges.end)) return;
    const card = t.querySelector("li");
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : t.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Alvo calculado a partir do card atual: cliques rápidos não perdem passos durante a animação.
    const pending = Number(t.dataset.target ?? t.scrollLeft);
    const index = Math.round(pending / step) + dir;
    const target = Math.max(0, Math.min(index * step, t.scrollWidth - t.clientWidth));
    t.dataset.target = String(target);
    t.scrollTo({ left: target, behavior: reduce ? "instant" : "smooth" });
    window.clearTimeout(Number(t.dataset.timer));
    t.dataset.timer = String(window.setTimeout(() => { delete t.dataset.target; }, 600));
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = categories.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onTrackKey(e: KeyboardEvent<HTMLUListElement>) {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") { e.preventDefault(); scroll(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); scroll(-1); }
  }

  const current = categories[active];

  return (
    <div className="solutions">
      <div className="solutions-bar">
        <div className="solutions-tabs" role="tablist" aria-label="Áreas de serviço">
          {categories.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`solucoes-aba-${c.id}`}
              aria-selected={i === active}
              aria-controls={`solucoes-painel-${c.id}`}
              tabIndex={i === active ? 0 : -1}
              className="solutions-tab"
              onClick={() => setActive(i)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="solutions-arrows">
          <button type="button" className="carousel-arrow" aria-label={`Serviços anteriores de ${current.name}`} aria-controls={`solucoes-lista-${current.id}`} aria-disabled={edges.start} onClick={() => scroll(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="carousel-arrow" aria-label={`Próximos serviços de ${current.name}`} aria-controls={`solucoes-lista-${current.id}`} aria-disabled={edges.end} onClick={() => scroll(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {categories.map((c, i) => (
        <div key={c.id} role="tabpanel" id={`solucoes-painel-${c.id}`} aria-labelledby={`solucoes-aba-${c.id}`} hidden={i !== active}>
          <ul
            ref={i === active ? trackRef : undefined}
            id={`solucoes-lista-${c.id}`}
            className="carousel-track"
            tabIndex={0}
            aria-label={`Serviços de ${c.name}. Use as setas para ver mais.`}
            onKeyDown={onTrackKey}
          >
            {c.items.map((it) => (
              <li key={it.name} className="solution-slide">
                <h3>{it.name}</h3>
                <p>{it.text}</p>
                <Link className="text-link" href={it.href} aria-label={`Ver detalhes de ${it.name}`}>
                  <span>Ver detalhes</span> <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="text-link text-link-muted solutions-area-link" href={c.href}>
            <span>Conhecer {c.name}</span> <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      ))}
    </div>
  );
}
