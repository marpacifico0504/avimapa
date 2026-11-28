import type { Metadata } from "next";
import Link from "next/link";
import { MediaFrame } from "@/components/media-frame";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Comunidad",
  description: "Conoce y participa en la comunidad Avimapa.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="page-hero page-hero--night">
        <div className="container">
          <p className="eyebrow">03 / SOMOS COMUNIDAD</p>
          <h1>Un lugar crece<br />cuando nos unimos.</h1>
          <p className="page-hero__intro">
            Avimapa es una historia compartida. Este espacio irá creciendo con
            las voces, recuerdos e ideas de quienes la construyen.
          </p>
          <span className="page-hero__stamp">JUNTOS<br />AVANZAMOS</span>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container community-layout">
          <div className="community-copy">
            <p className="eyebrow">UN ESPACIO DE TODAS Y TODOS</p>
            <h2>La memoria también se hace en comunidad.</h2>
            <p>
              Comparte una fotografía, una fecha importante, una historia o una
              actualización de una obra. Cada aporte ayuda a que el archivo de
              Avimapa sea más completo y fiel.
            </p>
            <div className="community-actions">
              <Link className="button button--dark" href="/historia/">
                Explorar la historia <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/obras/">
                Ver proyectos <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="community-detail">
              <span>UBICACIÓN</span>
              <p>{site.location}</p>
            </div>
          </div>
          <MediaFrame
            label="Retrato colectivo o encuentro comunitario"
            location="public/media/comunidad/encuentro.jpg"
            width={1200}
            height={1500}
            className="media-frame--portrait"
          />
        </div>
      </section>
      <section className="community-note">
        <div className="container community-note__inner">
          <p className="eyebrow">¿TIENES ALGO QUE AÑADIR?</p>
          <h2>La próxima página<br />la escribimos contigo.</h2>
          <p>
            Configura un correo o canal de contacto en <code>src/data/site.ts</code>
            {" "}cuando esté definido por la comunidad.
          </p>
        </div>
      </section>
    </>
  );
}
