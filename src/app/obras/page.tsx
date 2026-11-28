import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Obras y progreso",
  description: "Obras, iniciativas y avances de la comunidad Avimapa.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero page-hero--clay">
        <div className="container">
          <p className="eyebrow">02 / MANOS A LA OBRA</p>
          <h1>Lo que soñamos,<br />lo hacemos juntos.</h1>
          <p className="page-hero__intro">
            Un registro vivo de proyectos, obras y mejoras: lo que ya logramos,
            lo que está en marcha y lo que viene.
          </p>
          <span className="page-hero__stamp">AVANCE<br />COLECTIVO</span>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
          <SectionHeading
            eyebrow="DEL PLAN A LA REALIDAD"
            title="Progreso que se construye en equipo."
            description="Actualiza el estado y el periodo de cada proyecto para que la comunidad pueda seguir sus avances."
          />
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
