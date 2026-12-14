import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";
import { ClickTracking } from "@/components/site/click-tracking";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "AtuaTI | Sites, marketing e suporte de TI para pequenas empresas",
    template: "%s | AtuaTI",
  },
  description:
    "Criamos sites e campanhas para atrair clientes e cuidamos dos sistemas, computadores e redes de pequenas empresas. Atendimento presencial em São Paulo e região, e remoto.",
  // Símbolo do logo (A + TI). O favicon.ico fica em app/ e o Next o inclui sozinho.
  // "?v=3" força os navegadores a buscar o ícone novo (eles guardam favicons em cache por muito tempo).
  icons: {
    icon: [{ url: "/favicon.svg?v=3", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180" }],
  },
  openGraph: { type: "website", locale: "pt_BR", siteName: "AtuaTI" },
};

export const viewport: Viewport = { themeColor: "#071a2d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gtm = siteConfig.gtmId;
  return (
    <html lang="pt-BR">
      <body>
        {gtm && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
          </Script>
        )}
        {gtm && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtm}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <Header />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ClickTracking />
      </body>
    </html>
  );
}
