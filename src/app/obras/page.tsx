import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { ProgressList } from "@/components/progress-list";
import { pageAvailability, progressPage } from "@/data/pages";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Obras y progreso",
  description: progressPage.description,
};

export default function ProjectsPage() {
  if (!pageAvailability.progress) notFound();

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
