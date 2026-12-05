import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { SKILLS } from "@/data/constants";

/** Card linking to /projects/<slug>. Used on the Projects page and Home. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group pointer-events-auto flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(20,100%,70%)]/40 hover:shadow-[0_16px_40px_-20px_hsl(20,100%,70%)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-secondary">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={project.cover.endsWith(".svg")}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-foreground backdrop-blur">
            {project.category}
          </span>
          {project.inProgress && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-amber-500 backdrop-blur dark:text-amber-300">
              <span className="size-1.5 animate-pulse rounded-full bg-current" />
              In progress
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-foreground">{project.title}</h3>
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(20,100%,70%)]" />
        </div>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.skills.map((name) => {
            const skill = SKILLS[name];
            return (
              <span
                key={name}
                title={skill.label}
                className="inline-flex size-7 items-center justify-center rounded-md bg-secondary/60"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={skill.icon} alt={skill.label} className="size-4 object-contain" />
              </span>
            );
          })}
        </div>
      </div>
    </Link>
  );
}
