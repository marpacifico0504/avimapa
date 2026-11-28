import Link from "next/link";
import { site } from "@/data/site";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/asentamiento/", label: "El asentamiento" },
  { href: "/historia/", label: "Historia" },
  { href: "/obras/", label: "Obras y progreso" },
  { href: "/contacto/", label: "Contacto" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="Avimapa, inicio">
          <span className="brand__mark" aria-hidden="true">
            A
          </span>
          <span className="brand__name">AVIMAPA</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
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
            <span className="brand__mark" aria-hidden="true">
              A
            </span>
            <span className="brand__name">AVIMAPA</span>
          </Link>
          <p>{site.tagline}</p>
        </div>
        <div className="site-footer__links">
          <span>Secciones</span>
          <Link href="/asentamiento/">El asentamiento</Link>
          <Link href="/historia/">Historia</Link>
          <Link href="/obras/">Obras y progreso</Link>
          <Link href="/contacto/">Contacto</Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Avimapa</span>
        <span>{site.tagline}</span>
      </div>
    </footer>
  );
}
