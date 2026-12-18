import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const routes = ["/", "/servicos", "/seguranca-eletronica", "/sobre", "/sites-e-marketing", "/sites-e-marketing/criacao-de-sites", "/sites-e-marketing/gestao-de-trafego-pago", "/suporte-de-ti", "/suporte-de-ti/service-desk", "/suporte-de-ti/gestao-de-ti", "/contato"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${siteConfig.url}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.8 }));
}
