import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PlaceCard } from "@/components/place-card";
import { SectionHeading } from "@/components/section-heading";
import { places } from "@/data/places";
import { settlementPage } from "@/data/pages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "El asentamiento",
  description: settlementPage.description,
};

export default function SettlementPage() {
  return (
    <>
      <PageIntro {...settlementPage} />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="AVIMAPA"
            title={settlementPage.spacesTitle}
            description={site.settlementDescription}
          />
          <div className="place-grid">
            {places.map((place) => <PlaceCard key={place.id} place={place} />)}
          </div>
          <aside className="settlement-note">
            <div>
              <h2>{settlementPage.noteTitle}</h2>
              <p>{settlementPage.noteDescription}</p>
            </div>
            <span className="tag">{site.location}</span>
          </aside>
        </div>
      </section>
    </>
  );
}
