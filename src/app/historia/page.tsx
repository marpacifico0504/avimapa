import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { TimelineList } from "@/components/timeline-list";
import { historyPage } from "@/data/pages";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Historia",
  description: historyPage.description,
};

export default function HistoryPage() {
  return (
    <>
      <PageIntro {...historyPage} />
      <section className="section">
        <div className="container">
          <div className="editorial-banner">
            <p>{historyPage.note}</p>
          </div>
          <TimelineList moments={timeline} />
        </div>
      </section>
    </>
  );
}
