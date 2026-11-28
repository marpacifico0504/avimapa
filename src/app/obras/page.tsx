import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProgressList } from "@/components/progress-list";
import { progressPage } from "@/data/pages";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Obras y progreso",
  description: progressPage.description,
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro {...progressPage} />
      <section className="section">
        <div className="container">
          <div className="editorial-banner">
            <p>{progressPage.note}</p>
          </div>
          <ProgressList projects={projects} />
        </div>
      </section>
    </>
  );
}
