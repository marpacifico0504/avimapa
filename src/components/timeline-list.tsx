import type { TimelineMoment } from "@/data/timeline";
import { MediaFrame } from "@/components/media-frame";

type TimelineListProps = {
  moments: TimelineMoment[];
};

export function TimelineList({ moments }: TimelineListProps) {
  return (
    <ol className="timeline">
      {moments.map((moment, index) => (
        <li className="timeline__item" key={moment.id}>
          <div className="timeline__rail" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <article className="timeline-card">
            <div className="timeline-card__copy">
              <div className="timeline-card__meta">
                <span>{moment.period}</span>
                <span className="tag">{moment.category}</span>
              </div>
              <h3>{moment.title}</h3>
              <p>{moment.description}</p>
              {moment.isDraft ? (
                <span className="editorial-note">Borrador · validar antes de publicar</span>
              ) : null}
            </div>
            <MediaFrame {...moment.media} className="media-frame--timeline" />
          </article>
        </li>
      ))}
    </ol>
  );
}
