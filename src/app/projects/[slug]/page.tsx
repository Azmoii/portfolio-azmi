import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, User } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { config } from "@/data/config";
import { SKILLS } from "@/data/constants";
import projects, { getProject } from "@/data/projects";
import { FadeIn, PageShell, SkillChip } from "@/components/page/page-shell";
import { Button } from "@/components/ui/button";
import SlideShow from "@/components/slide-show";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return {
    title: `${project.title} | ${config.author}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageShell className="max-w-4xl">
      <Link
        href="/projects"
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="size-4" /> All projects
      </Link>

      {/* ── Title ── */}
      <FadeIn>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[hsl(20,100%,70%)] text-sm font-medium tracking-[0.2em] uppercase">
            {project.category}
          </span>
          {project.inProgress && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-widest text-amber-500 dark:text-amber-300">
            <span className="size-1.5 animate-pulse rounded-full bg-current" />
            In progress
          </span>
          )}
        </div>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{project.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4" /> {project.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <User className="size-4" /> {project.role}
          </span>
        </div>

        {(project.live || project.github) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && (
              <Link href={project.live} target="_blank" rel="noopener">
                <Button className="gap-2">
                  Visit live site <ArrowUpRight className="size-4" />
                </Button>
              </Link>
            )}
            {project.github && (
              <Link href={project.github} target="_blank" rel="noopener">
                <Button variant="outline" className="gap-2">
                  <SiGithub className="size-4" /> Source code
                </Button>
              </Link>
            )}
          </div>
        )}
      </FadeIn>

      {/* ── Cover ── */}
      <FadeIn delay={0.1} className="mt-12">
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-secondary">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            unoptimized={project.cover.endsWith(".svg")}
            className="object-cover"
          />
        </div>
      </FadeIn>

      {/* ── Tech used ── */}
      <FadeIn className="mt-12">
        <h2 className="font-display text-xl font-bold text-foreground mb-4">Built with</h2>
        <div className="flex flex-wrap gap-2">
          {project.skills.map((name) => (
            <SkillChip key={name} label={SKILLS[name].label} icon={SKILLS[name].icon} />
          ))}
          {project.tools?.map((tool) => (
            <SkillChip key={tool} label={tool} />
          ))}
        </div>
      </FadeIn>

      {/* ── Overview ── */}
      <FadeIn className="mt-12">
        <h2 className="font-display text-xl font-bold text-foreground mb-4">Overview</h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          {project.overview.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </FadeIn>

      {/* ── Features ── */}
      <FadeIn className="mt-12">
        <h2 className="font-display text-xl font-bold text-foreground mb-4">Key features</h2>
        <ul className="space-y-3">
          {project.features.map((f, i) => (
            <li key={i} className="flex gap-3 text-muted-foreground">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[hsl(20,100%,70%)]" />
              {f}
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* ── Challenge / Outcome ── */}
      {(project.challenge || project.outcome) && (
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {project.challenge && (
            <FadeIn className="rounded-2xl border border-border bg-card/60 p-6">
              <h2 className="font-display text-lg font-bold text-foreground mb-2">Challenge</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.challenge}</p>
            </FadeIn>
          )}
          {project.outcome && (
            <FadeIn delay={0.05} className="rounded-2xl border border-border bg-card/60 p-6">
              <h2 className="font-display text-lg font-bold text-foreground mb-2">Outcome</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.outcome}</p>
            </FadeIn>
          )}
        </div>
      )}

      {/* ── Screenshots ── */}
      {project.screenshots.length > 0 && (
        <FadeIn className="mt-12">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">Screenshots</h2>
          <SlideShow images={project.screenshots} />
        </FadeIn>
      )}

      {/* ── Next project ── */}
      {next && next.slug !== project.slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between rounded-2xl border border-border p-6 transition-colors hover:border-[hsl(20,100%,70%)]/40"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Next project</p>
            <p className="mt-1 font-display text-xl font-bold text-foreground">{next.title}</p>
          </div>
          <ArrowUpRight className="size-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[hsl(20,100%,70%)]" />
        </Link>
      )}
    </PageShell>
  );
}
