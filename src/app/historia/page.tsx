import type { Metadata } from "next";
import { TimelineList } from "@/components/timeline-list";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Historia",
  description: "Una línea de tiempo para guardar y compartir la historia de Avimapa.",
};

export default function HistoryPage() {
  return (
    <>
      <section className="page-hero page-hero--sage">
        <div className="container">
          <p className="eyebrow">01 / MEMORIA VIVA</p>
          <h1>Una historia que<br />seguimos escribiendo.</h1>
          <p className="page-hero__intro">
            Cada recuerdo suma. Recorre los momentos importantes de Avimapa y
            ayúdanos a completar esta memoria colectiva.
          </p>
          <span className="page-hero__stamp">NUESTRA<br />HISTORIA</span>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
          <div className="editorial-banner">
            <span className="editorial-banner__dot" />
            <p>
              Los textos y fechas visibles son espacios de referencia. Deben
              reemplazarse por información validada por la comunidad.
            </p>
          </div>
          <TimelineList moments={timeline} />
        </div>
      </section>
    </>
  );
}
