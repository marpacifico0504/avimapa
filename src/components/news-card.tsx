import type { NewsItem } from "@/data/news";
import { MediaFrame } from "@/components/media-frame";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="news-card">
      <MediaFrame {...item.media} className="media-frame--news" />
      <div className="news-card__body">
        <div className="news-card__meta">
          <span>{item.date}</span>
          <span className="tag">{item.category}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {item.isDraft ? (
          <span className="editorial-note">Borrador editable</span>
        ) : null}
      </div>
    </article>
  );
}
