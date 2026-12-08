"use client";

import { useEffect } from "react";

/**
 * O site anterior era uma página única com âncoras. Na home atual, #sobre é a abertura,
 * #servicos são as soluções e #contato é o bloco final. As âncoras que saíram da home
 * são trocadas aqui, porque o redirecionamento do servidor não enxerga o trecho após "#".
 */
const legacy: Record<string, string> = {
  "#inicio": "#sobre",
  "#planos": "/suporte-de-ti/service-desk#planos",
  "#processo": "/suporte-de-ti#como-funciona",
  "#como-atendemos": "/suporte-de-ti#como-funciona",
  "#seguranca-eletronica": "/seguranca-eletronica",
};

export function LegacyHashRedirect() {
  useEffect(() => {
    const redirect = () => {
      const target = legacy[window.location.hash];
      if (target) window.location.replace(target);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);
  return null;
}
