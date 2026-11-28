import type { Project } from "@/data/projects";
import { MediaFrame } from "@/components/media-frame";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <MediaFrame {...project.media} className="media-frame--project" />
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.period}</span>
          <span className="tag">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className="editorial-note">Contenido de referencia · validar</span>
      </div>
    </article>
  );
}
