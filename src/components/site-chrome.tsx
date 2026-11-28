import Link from "next/link";
import { pageAvailability } from "@/data/pages";
import { site } from "@/data/site";

const navigation = [
  { href: "/", label: "Inicio", enabled: true },
  {
    href: "/asentamiento/",
    label: "El asentamiento",
    enabled: pageAvailability.settlement,
  },
  { href: "/historia/", label: "Historia", enabled: pageAvailability.history },
  { href: "/obras/", label: "Obras y progreso", enabled: pageAvailability.progress },
  { href: "/contacto/", label: "Contacto", enabled: pageAvailability.contact },
];
const visibleNavigation = navigation.filter((item) => item.enabled);

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="Avimapa, inicio">
          <span className="brand__name">AVIMAPA</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          {visibleNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/asentamiento/">
          Conócenos <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div>
          <Link className="brand brand--footer" href="/">
            <span className="brand__name">AVIMAPA</span>
          </Link>
          <p>{site.tagline}</p>
        </div>
        <div className="site-footer__links">
          <span>Secciones</span>
          {visibleNavigation
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Avimapa</span>
        <span>{site.tagline}</span>
      </div>
    </footer>
  );
}
