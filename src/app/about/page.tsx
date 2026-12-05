import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Heart,
  MessageCircle,
  Puzzle,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { config } from "@/data/config";
import { PROFILE, type Quality } from "@/data/profile";
import { FadeIn, PageHeader, PageShell, SubHeading } from "@/components/page/page-shell";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: `About Me | ${config.author}`,
  description: `Personal details and personal qualities of ${config.author}.`,
};

const QUALITY_ICONS: Record<Quality["icon"], LucideIcon> = {
  users: Users,
  puzzle: Puzzle,
  message: MessageCircle,
  clock: Clock,
  sparkles: Sparkles,
  book: BookOpen,
  target: Target,
  heart: Heart,
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="About Me"
        title={<>Hi, I&apos;m {config.author}</>}
        description={config.description.short}
      />

      {/* ── Bio + personal details ── */}
      <section className="grid gap-10 md:grid-cols-[280px_1fr] lg:gap-16 mb-24">
        <FadeIn>
          <div className="relative mx-auto w-56 md:w-full aspect-square overflow-hidden rounded-2xl ring-1 ring-border">
            <Image
              src={PROFILE.photo}
              alt={`Photo of ${config.author}`}
              fill
              sizes="280px"
              unoptimized={PROFILE.photo.endsWith(".svg")}
              className="object-cover"
            />
          </div>
        </FadeIn>

        <div>
          <FadeIn className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            {PROFILE.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </FadeIn>

          <FadeIn delay={0.1} className="mt-10">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">
              Personal Details
            </h2>
            <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              {PROFILE.personalDetails.map((d) => (
                <div key={d.label} className="bg-background/90 px-5 py-4">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                    {d.label}
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">{d.value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn delay={0.15} className="mt-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-secondary/30 px-4 py-1.5 text-sm text-foreground/80"
                >
                  {interest}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Personal qualities ── */}
      <section aria-labelledby="qualities" className="mb-24">
        <SubHeading id="qualities">Personal Qualities</SubHeading>
        <p className="-mt-4 mb-10 max-w-2xl text-muted-foreground">
          The strengths I bring to a team, each with a real example.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.qualities.map((q, i) => {
            const Icon = QUALITY_ICONS[q.icon] ?? Sparkles;
            return (
              <FadeIn key={q.title} delay={i * 0.05}>
                <article className="group h-full rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-[hsl(20,100%,70%)]/40">
                  <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-[hsl(20,100%,70%)]/10 text-[hsl(20,100%,70%)]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">{q.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {q.description}
                  </p>
                  <p className="mt-4 border-l-2 border-[hsl(20,100%,70%)]/50 pl-3 text-sm italic text-foreground/80 leading-relaxed">
                    {q.example}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <FadeIn className="flex flex-col sm:flex-row gap-3">
        <Link href="/education">
          <Button variant="outline" className="gap-2">
            My Education <ArrowRight className="size-4" />
          </Button>
        </Link>
        <Link href="/contact">
          <Button className="gap-2">
            Get in touch <ArrowRight className="size-4" />
          </Button>
        </Link>
      </FadeIn>
    </PageShell>
  );
}
