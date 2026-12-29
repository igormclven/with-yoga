"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, HeartShakingHands, MenuList } from "@gympass/yoga-icons";

import { isActivePath, navigationItems } from "@/lib/navigation";
import { Icon } from "@/lib/yoga-components";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Icon as={HeartShakingHands} size="xsmall" fill="white" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Bienestar Yoga</span>
            <span className="brand-tagline">Yoga + Next.js</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigationItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "nav-link is-active" : "nav-link"}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setOpenPath(menuOpen ? null : pathname)}
        >
          <Icon
            as={menuOpen ? Close : MenuList}
            size="small"
            fill="currentColor"
          />
          <span className="sr-only">
            {menuOpen ? "Cerrar menú" : "Abrir menú"}
          </span>
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={menuOpen ? "mobile-nav is-open" : "mobile-nav"}
        aria-label="Navegación móvil"
        hidden={!menuOpen}
      >
        <div className="container mobile-nav-inner">
          {navigationItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active ? "mobile-nav-link is-active" : "mobile-nav-link"
                }
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
