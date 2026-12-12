"use client";

import { useState, type FormEvent } from "react";
import { securityServices } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-link";

const propertyTypes = ["Comércio ou loja", "Escritório ou consultório", "Residência", "Condomínio", "Outro"];
const cameraCounts = ["Ainda não sei", "1 a 4 câmeras", "5 a 8 câmeras", "9 a 16 câmeras", "Mais de 16 câmeras"];

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Cotador guiado: monta um resumo e abre a conversa no WhatsApp. Nada é enviado a um servidor. */
export function SecurityQuote() {
  const [property, setProperty] = useState("");
  const [district, setDistrict] = useState("");
  const [solutions, setSolutions] = useState<string[]>([]);
  const [cameras, setCameras] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const wantsCameras = solutions.includes("cameras");

  function toggle(id: string) {
    setSolutions((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function buildMessage() {
    const names = securityServices.filter((s) => solutions.includes(s.id)).map((s) => s.name);
    const lines = [
      "Olá! Quero um orçamento de segurança eletrônica.",
      `Tipo de imóvel: ${property}`,
      `Bairro: ${district.trim()}`,
      `Soluções: ${names.join(", ")}`,
    ];
    if (wantsCameras && cameras) lines.push(`Quantidade aproximada de câmeras: ${cameras}`);
    return lines.join("\n");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!property) next.property = "Escolha o tipo de imóvel.";
    if (!district.trim()) next.district = "Informe o bairro.";
    if (solutions.length === 0) next.solutions = "Escolha pelo menos uma solução.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[data-field="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    const w = window as DataLayerWindow;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "whatsapp_click",
      contact_type: "contato",
      contact_method: "whatsapp",
      wa_service: "seguranca-eletronica",
      wa_plan: "",
      wa_location: "cotador-seguranca",
      page_path: window.location.pathname,
    });
    window.open(whatsappUrl(buildMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="q-imovel">Tipo de imóvel</label>
        <select
          id="q-imovel"
          data-field="property"
          value={property}
          onChange={(e) => setProperty(e.target.value)}
          aria-invalid={errors.property ? true : undefined}
          aria-describedby={errors.property ? "q-imovel-erro" : undefined}
        >
          <option value="">Selecione</option>
          {propertyTypes.map((p) => <option key={p}>{p}</option>)}
        </select>
        {errors.property && <p className="field-error" id="q-imovel-erro">{errors.property}</p>}
      </div>

      <div className="field">
        <label htmlFor="q-bairro">Bairro</label>
        <input
          id="q-bairro"
          data-field="district"
          type="text"
          autoComplete="address-level3"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          aria-invalid={errors.district ? true : undefined}
          aria-describedby={errors.district ? "q-bairro-erro" : undefined}
        />
        {errors.district && <p className="field-error" id="q-bairro-erro">{errors.district}</p>}
      </div>

      <fieldset className="field" aria-describedby={errors.solutions ? "q-solucoes-erro" : undefined}>
        <legend>Solução desejada</legend>
        <div className="check-grid">
          {securityServices.map((s, i) => (
            <label key={s.id} className="check-option">
              <input
                type="checkbox"
                checked={solutions.includes(s.id)}
                onChange={() => toggle(s.id)}
                data-field={i === 0 ? "solutions" : undefined}
              />
              <span>{s.name}</span>
            </label>
          ))}
        </div>
        {errors.solutions && <p className="field-error" id="q-solucoes-erro">{errors.solutions}</p>}
      </fieldset>

      {wantsCameras && (
        <div className="field">
          <label htmlFor="q-cameras">Quantidade aproximada de câmeras <span className="optional">(opcional)</span></label>
          <select id="q-cameras" value={cameras} onChange={(e) => setCameras(e.target.value)}>
            <option value="">Selecione</option>
            {cameraCounts.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      )}

      <button type="submit" className="btn btn-whatsapp btn-block">
        <WhatsAppIcon /> Enviar resumo pelo WhatsApp
      </button>
      <p className="form-note">O WhatsApp abre com o resumo pronto. Você revisa antes de enviar.</p>
    </form>
  );
}
