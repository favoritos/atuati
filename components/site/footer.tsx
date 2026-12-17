import Link from "next/link";
import { securityHref, siteConfig } from "@/lib/site-config";
import { Logo } from "./logo";
import { PageWhatsAppLink } from "./page-whatsapp-link";
import { PhoneLink } from "./whatsapp-link";

export function Footer() {
  return (
    <footer className="site-footer" data-hide-float="">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo tone="light" />
          <p>Tecnologia que faz seu negócio funcionar.</p>
        </div>

        <div>
          <h2 className="footer-title">Serviços</h2>
          <ul>
            <li><Link href="/servicos">Nossos serviços</Link></li>
            <li><Link href="/sites-e-marketing">Sites e marketing</Link></li>
            <li><Link href="/suporte-de-ti">Suporte de TI</Link></li>
            <li><Link href="/suporte-de-ti/service-desk">Service Desk</Link></li>
            <li><Link href={securityHref}>Segurança eletrônica</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Empresa</h2>
          <ul>
            <li><Link href="/sobre">Sobre a AtuaTI</Link></li>
            <li><Link href="/contato">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Contato</h2>
          <ul>
            <li>
              <PageWhatsAppLink location="rodape">
                WhatsApp {siteConfig.phone.display}
              </PageWhatsAppLink>
            </li>
            <li>
              <PhoneLink service="geral" location="rodape">Ligar {siteConfig.phone.display}</PhoneLink>
            </li>
            <li className="footer-coverage">{siteConfig.coverage.summary}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} AtuaTI. Todos os direitos reservados. CNPJ {siteConfig.cnpj}</span>
        <span>Fotos: Unsplash e Wikimedia Commons.</span>
      </div>
    </footer>
  );
}
