"use client";

import { useEffect } from "react";

/**
 * O site anterior era uma página única com âncoras. #inicio, #servicos e #contato
 * continuam existindo na home; #sobre e #seguranca-eletronica levam às páginas próprias. "Como atendemos" (#planos) e "Processo"
 * (#processo) foram reunidos na seção #como-atendemos; estas âncoras são trocadas
 * aqui porque o redirecionamento do servidor não enxerga o trecho após "#".
 */
const legacy: Record<string, string> = {
  "#planos": "#como-atendemos",
  "#processo": "#como-atendemos",
  "#sobre": "/sobre",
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
