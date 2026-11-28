import type { Project } from "@/data/projects";
import { MediaFrame } from "@/components/media-frame";

export function ProgressList({ projects }: { projects: Project[] }) {
  return (
    <ol className="progress-list">
      {projects.map((project, index) => (
        <li className="progress-list__item" key={project.id}>
          <span className="progress-list__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <article className="progress-card">
            <div className="progress-card__body">
              <div className="progress-card__meta">
                <span>{project.period}</span>
                <span className="tag">{project.status}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <dl className="progress-card__details">
                <div>
                  <dt>Etapa</dt>
                  <dd>{project.stage}</dd>
                </div>
                <div>
                  <dt>Objetivo</dt>
                  <dd>{project.objective}</dd>
                </div>
                <div>
                  <dt>Avances</dt>
                  <dd>{project.actions}</dd>
                </div>
                <div>
                  <dt>Resultado</dt>
                  <dd>{project.result}</dd>
                </div>
                <div>
                  <dt>Siguiente paso</dt>
                  <dd>{project.nextStep}</dd>
                </div>
              </dl>
              {project.isDraft ? (
                <span className="editorial-note">Borrador · validar antes de publicar</span>
              ) : null}
            </div>
            <MediaFrame {...project.media} className="media-frame--progress" />
          </article>
        </li>
      ))}
    </ol>
  );
}
