export interface NavItem {
  href: string;
  label: string;
}

export const navigationItems: NavItem[] = [
  { href: "/", label: "Panel" },
  { href: "/actividades", label: "Actividades" },
  { href: "/progreso", label: "Progreso" },
  { href: "/componentes", label: "Componentes" },
  { href: "/guia", label: "Guía" },
];

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
