import Link from "next/link";
import { MediaFrame } from "@/components/media-frame";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { TimelineList } from "@/components/timeline-list";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { timeline } from "@/data/timeline";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__grain" aria-hidden="true" />
        <div className="container hero__layout">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--light">UN LUGAR, MUCHAS HISTORIAS</p>
            <h1>Avimapa.<br /><span>Hecho</span> de todos.</h1>
            <p className="hero__description">{site.introduction}</p>
            <div className="hero__actions">
              <Link className="button button--lime" href="/historia/">
                Conoce nuestra historia <span aria-hidden="true">↗</span>
              </Link>
              <Link className="hero__secondary" href="/obras/">
                Ver lo que estamos construyendo
              </Link>
            </div>
            <div className="hero__index">
              <span>01 — MEMORIA</span>
              <span>02 — PROGRESO</span>
              <span>03 — COMUNIDAD</span>
            </div>
          </div>
          <div className="hero__visual">
            <MediaFrame
              label="Fotografía panorámica de Avimapa"
              location="public/media/comunidad/portada.jpg"
              width={1920}
              height={1080}
              className="media-frame--hero"
              priority
            />
            <span className="hero__visual-caption">EL LUGAR QUE LLAMAMOS HOGAR</span>
            <span className="hero__orbit" aria-hidden="true">A</span>
          </div>
        </div>
        <div className="hero__bottom">
          <span>DESLIZA PARA DESCUBRIR</span>
          <span aria-hidden="true">↓</span>
          <span>PERÚ · COMUNIDAD POR COMPLETAR</span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip__inner">
          <span className="intro-strip__number">AV.</span>
          <p>
            {site.tagline} Un archivo vivo de lo que somos y de todo lo que
            podemos llegar a ser.
          </p>
          <Link href="/comunidad/" aria-label="Conoce la comunidad">
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow="01 / NUESTRA MEMORIA"
              title="Los momentos que nos trajeron hasta aquí."
              description="Una cronología abierta para recordar, aprender y sumar nuevas páginas."
            />
            <Link className="text-link" href="/historia/">
              Toda la historia <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <TimelineList moments={timeline.slice(0, 2)} />
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow="02 / LO QUE CONSTRUIMOS"
              title="Pequeños pasos. Grandes cambios."
              description="Proyectos e iniciativas que muestran el trabajo y las ideas de la comunidad."
            />
            <Link className="text-link" href="/obras/">
              Explorar proyectos <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="project-grid project-grid--home">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container closing__inner">
          <p className="eyebrow eyebrow--light">EL FUTURO TAMBIÉN ES NUESTRO</p>
          <h2>Lo mejor de Avimapa<br />todavía está por hacerse.</h2>
          <Link className="button button--lime" href="/comunidad/">
            Sé parte de la historia <span aria-hidden="true">↗</span>
          </Link>
          <span className="closing__mark" aria-hidden="true">A</span>
        </div>
      </section>
    </>
  );
}
