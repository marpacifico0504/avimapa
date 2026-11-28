import type { Metadata } from "next";
import Link from "next/link";
import { MediaFrame } from "@/components/media-frame";
import { NewsCard } from "@/components/news-card";
import { SectionHeading } from "@/components/section-heading";
import { news } from "@/data/news";
import { homePage } from "@/data/pages";

export const metadata: Metadata = {
  title: "Inicio",
  description: homePage.description,
};

export default function HomePage() {
  return (
    <>
      <section className="home-intro">
        <div className="container home-intro__grid">
          <div>
            <p className="eyebrow">{homePage.eyebrow}</p>
            <h1>
              {homePage.title}<br />
              <span>{homePage.highlight}</span>
            </h1>
            <p className="home-intro__description">{homePage.description}</p>
            <div className="home-intro__links">
              <Link className="button" href="/asentamiento/">
                Conoce Avimapa <span aria-hidden="true">→</span>
              </Link>
              <Link className="text-link" href="/contacto/">
                Canales oficiales <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="home-intro__media">
            <MediaFrame
              label="Fotografía panorámica del asentamiento"
              location="public/media/comunidad/portada.png"
              width={1600}
              height={900}
              className="media-frame--hero"
              priority
              asset={{
                kind: "image",
                src: "/media/comunidad/portada.png",
                alt: "Vista panorámica del asentamiento humano Avimapa",
              }}
            />
            <div className="home-intro__caption">
              <span>AVIMAPA</span>
              <span>VISTA DEL ASENTAMIENTO</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow={homePage.updatesEyebrow}
              title={homePage.updatesTitle}
              description={homePage.updatesDescription}
            />
            <Link className="text-link" href="/contacto/">
              Contactar <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="news-grid">
            {news.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
