"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navGroups, navItems } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { pageContact, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./logo";
import { PhoneLink } from "./whatsapp-link";

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Header() {
  const pathname = usePathname();
  const contact = pageContact(pathname);
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Momento em que o submenu foi aberto pelo mouse: um clique logo em seguida não deve fechá-lo.
  const hoverOpenedAt = useRef(0);

  // Fecha tudo ao trocar de página (ajuste de estado durante a renderização).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }

  // Marca o documento enquanto o menu móvel está aberto (trava a rolagem e esconde o WhatsApp flutuante).
  useEffect(() => {
    const root = document.documentElement;
    if (mobileOpen) root.setAttribute("data-menu-open", "");
    else root.removeAttribute("data-menu-open");
    return () => root.removeAttribute("data-menu-open");
  }, [mobileOpen]);

  // Se a janela passar para o layout de desktop com o menu móvel aberto, fecha o menu (libera a rolagem).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1181px)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Esc fecha submenu/menu; clique fora fecha o submenu do desktop.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (openGroup !== null) {
        buttonRefs.current[openGroup]?.focus();
        setOpenGroup(null);
      }
      if (mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointer(e: PointerEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openGroup, mobileOpen]);

  const isCurrent = (href: string) => href === pathname;
  const groupCurrent = (group: (typeof navGroups)[number]) =>
    isCurrent(group.href) || group.items.some((it) => pathname === it.href || pathname.startsWith(`${it.href}/`));

  const close = () => {
    setOpenGroup(null);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="wrap header-inner">
        <Logo />

        <nav ref={navRef} className="nav-desktop" aria-label="Navegação principal">
          <ul>
            {navItems.map((item) => {
              if (item.kind === "link") {
                return (
                  <li key={item.link.label}>
                    <NavLink href={item.link.href} className="nav-link" current={isCurrent(item.link.href)} onClick={close}>
                      {item.link.label}
                    </NavLink>
                  </li>
                );
              }
              const group = item.group;
              const i = navGroups.indexOf(group);
              const open = openGroup === i;
              const panelId = `menu-grupo-${i}`;
              return (
                <li
                  key={group.label}
                  className="nav-group"
                  onMouseEnter={() => {
                    if (openGroup !== i) hoverOpenedAt.current = Date.now();
                    setOpenGroup(i);
                  }}
                  onMouseLeave={() => setOpenGroup((g) => (g === i ? null : g))}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenGroup((g) => (g === i ? null : g));
                  }}
                >
                  <Link
                    href={group.href}
                    className="nav-link nav-group-link"
                    aria-current={isCurrent(group.href) ? "page" : groupCurrent(group) ? "true" : undefined}
                    onClick={close}
                  >
                    {group.label}
                  </Link>
                  <button
                    ref={(el) => {
                      buttonRefs.current[i] = el;
                    }}
                    type="button"
                    className="nav-trigger nav-chevron"
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={`Abrir submenu de ${group.label}`}
                    onClick={() => {
                      if (open && Date.now() - hoverOpenedAt.current < 700) return;
                      setOpenGroup(open ? null : i);
                    }}
                  >
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                  <div id={panelId} className="nav-panel" data-open={open ? "" : undefined}>
                    <Link className="nav-panel-overview" href={group.overview.href} onClick={close}>
                      {group.overview.label}
                    </Link>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} onClick={close}>{item.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          className="btn btn-primary btn-small header-cta"
          href={whatsappUrl(contact.message)}
          target="_blank"
          rel="noopener noreferrer"
          data-wa=""
          data-wa-service={contact.service}
          data-wa-location="cabecalho"
        >
          Pedir orçamento
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="menu-movel"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          <span className="sr-only">{mobileOpen ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      <nav id="menu-movel" className="nav-mobile" data-open={mobileOpen ? "" : undefined} aria-label="Menu" hidden={!mobileOpen}>
        <ul className="wrap">
          {navItems.map((item) => {
            if (item.kind === "link") {
              return (
                <li key={item.link.label}>
                  <NavLink href={item.link.href} className="m-link" current={isCurrent(item.link.href)} onClick={close}>
                    {item.link.label}
                  </NavLink>
                </li>
              );
            }
            const group = item.group;
            const i = navGroups.indexOf(group);
            const open = mobileGroup === i;
            const panelId = `menu-movel-grupo-${i}`;
            return (
              <li key={group.label} className="m-group">
                <button
                  type="button"
                  className="m-trigger"
                  data-current={groupCurrent(group) ? "" : undefined}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setMobileGroup(open ? null : i)}
                >
                  {group.label}
                  <ChevronDown size={20} aria-hidden="true" />
                </button>
                <ul id={panelId} className="m-panel" hidden={!open}>
                  <li>
                    <Link className="m-overview" href={group.overview.href} onClick={close}>{group.overview.label}</Link>
                  </li>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={close}>{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
          <li className="m-cta">
            <a
              className="btn btn-primary btn-block"
              href={whatsappUrl(contact.message)}
              target="_blank"
              rel="noopener noreferrer"
              data-wa=""
              data-wa-service={contact.service}
              data-wa-location="menu-movel"
            >
              Pedir orçamento pelo WhatsApp
            </a>
            <PhoneLink className="m-phone" service="geral" location="menu-movel" onClick={close}>
              Ligar {siteConfig.phone.display}
            </PhoneLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function NavLink({
  href,
  className,
  current,
  onClick,
  children,
}: {
  href: string;
  className: string;
  current?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  if (isExternal(href)) {
    return <a href={href} className={className} onClick={onClick}>{children}</a>;
  }
  return (
    <Link href={href} className={className} aria-current={current ? "page" : undefined} onClick={onClick}>
      {children}
    </Link>
  );
}
