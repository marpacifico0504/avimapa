import Link from "next/link";
import { site } from "@/data/site";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/historia/", label: "Historia" },
  { href: "/obras/", label: "Obras y progreso" },
  { href: "/comunidad/", label: "Comunidad" },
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
        <Link className="header-cta" href="/comunidad/">
          Súmate <span aria-hidden="true">↗</span>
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
          <span>Explora</span>
          <Link href="/historia/">Nuestra historia</Link>
          <Link href="/obras/">Obras y progreso</Link>
          <Link href="/comunidad/">Comunidad</Link>
        </div>
        <div className="site-footer__note">
          <span>HECHO EN COMUNIDAD</span>
          <p>Un lugar para recordar lo que fuimos y compartir lo que seremos.</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Avimapa</span>
        <span>Memoria que nos une · futuro que construimos</span>
      </div>
    </footer>
  );
}
