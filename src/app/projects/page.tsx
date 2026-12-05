import { config } from "@/data/config";
import projects from "@/data/projects";
import { FadeIn, PageHeader, PageShell } from "@/components/page/page-shell";
import ProjectCard from "@/components/projects/project-card";

export const metadata = {
  title: `Projects | ${config.author}`,
  description: `Projects and work produced by ${config.author}.`,
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Projects"
        title="Work I've Built"
        description="A selection of my coursework, internship and personal projects. Click a project to see the details."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={(i % 3) * 0.06}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </PageShell>
  );
}
