import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import { FadeIn, PageHeader, PageShell } from "@/components/page/page-shell";
import { ExperienceCard } from "@/components/sections/experience";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: `Experience | ${config.author}`,
  description: `Work experience of ${config.author}.`,
};

export default function ExperiencePage() {
  return (
    <PageShell className="max-w-4xl">
      <PageHeader
        eyebrow="Experience"
        title="Work Experience"
        description="Where I've worked and what I contributed."
      />

      <div className="flex flex-col gap-8 md:gap-10">
        {EXPERIENCE.map((exp, index) => (
          <ExperienceCard key={exp.id} experience={exp} index={index} />
        ))}
      </div>

      <FadeIn className="mt-16 flex flex-col sm:flex-row gap-3">
        <Link href="/projects">
          <Button variant="outline" className="gap-2">
            See my projects <ArrowRight className="size-4" />
          </Button>
        </Link>
        <Link href="/resume">
          <Button className="gap-2">
            View my résumé <ArrowRight className="size-4" />
          </Button>
        </Link>
      </FadeIn>
    </PageShell>
  );
}
