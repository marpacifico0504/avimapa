import type { CommunityPlace } from "@/data/places";
import { MediaFrame } from "@/components/media-frame";

export function PlaceCard({ place }: { place: CommunityPlace }) {
  return (
    <article className="place-card">
      <MediaFrame {...place.media} className="media-frame--place" />
      <div className="place-card__body">
        <div className="place-card__meta">
          <span>{place.category}</span>
          <span className="tag">{place.isDraft ? "Datos por completar" : "Avimapa"}</span>
        </div>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <ul className="place-card__features">
          {place.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </div>
    </article>
  );
}
