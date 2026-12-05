"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import projects from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import ProjectCard from "../projects/project-card";
import { Button } from "../ui/button";

/** Home-page preview: up to 3 featured projects + link to the full Projects page. */
const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const shown = featured.length ? featured : projects.slice(0, 3);

  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto md:min-h-[130vh] px-4">
      <SectionHeader id="projects" title="Featured Projects" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/projects" className="pointer-events-auto">
          <Button size="lg" className="gap-2">
            View all projects <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
};

export default ProjectsSection;
