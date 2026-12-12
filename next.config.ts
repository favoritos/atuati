import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Atalhos e endereços prováveis para as novas páginas.
      { source: "/sobre-nos", destination: "/sobre", permanent: true },
      { source: "/quem-somos", destination: "/sobre", permanent: true },
      { source: "/planos", destination: "/suporte-de-ti/service-desk#planos", permanent: true },
      { source: "/service-desk", destination: "/suporte-de-ti/service-desk", permanent: true },
      { source: "/suporte", destination: "/suporte-de-ti", permanent: true },
      { source: "/sites", destination: "/sites-e-marketing", permanent: true },
      { source: "/marketing", destination: "/sites-e-marketing", permanent: true },
      { source: "/trafego-pago", destination: "/sites-e-marketing/gestao-de-trafego-pago", permanent: true },
      { source: "/gestao-de-trafego-pago", destination: "/sites-e-marketing/gestao-de-trafego-pago", permanent: true },
      { source: "/seguranca", destination: "/seguranca-eletronica", permanent: true },
      { source: "/cameras-de-seguranca", destination: "/seguranca-eletronica#cameras", permanent: true },
    ];
  },
};

export default nextConfig;
