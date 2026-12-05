import { Award, GraduationCap, MapPin } from "lucide-react";
import { config } from "@/data/config";
import { EDUCATION } from "@/data/education";
import { FadeIn, PageHeader, PageShell } from "@/components/page/page-shell";

export const metadata = {
  title: `Education | ${config.author}`,
  description: `Academic history of ${config.author}.`,
};

export default function EducationPage() {
  return (
    <PageShell className="max-w-4xl">
      <PageHeader
        eyebrow="Education"
        title="Academic History"
        description="My education so far, most recent first."
      />

      <ol className="relative border-l border-border ml-3 md:ml-4 space-y-12">
        {EDUCATION.map((edu, i) => {
          const current = edu.end === "Present";
          return (
            <li key={edu.id} className="relative pl-8 md:pl-12">
              {/* timeline dot */}
              <span
                className={
                  "absolute -left-[13px] top-1 flex size-6 items-center justify-center rounded-full ring-4 ring-background " +
                  (current
                    ? "bg-[hsl(20,100%,70%)] text-black"
                    : "bg-secondary text-muted-foreground")
                }
              >
                <GraduationCap className="size-3.5" />
              </span>

              <FadeIn delay={i * 0.08}>
                <article className="rounded-2xl border border-border bg-card/60 p-6 md:p-8 backdrop-blur-sm">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-[hsl(20,100%,70%)]">
                        {edu.start} – {edu.end}
                      </p>
                      <h2 className="mt-2 font-display text-xl md:text-2xl font-bold text-foreground">
                        {edu.qualification}
                      </h2>
                      <p className="mt-1 text-base font-medium text-muted-foreground">
                        {edu.institution}
                      </p>
                      {edu.location && (
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MapPin className="size-3.5" /> {edu.location}
                        </p>
                      )}
                    </div>
                    {edu.result && (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-3 py-1 text-sm font-medium text-foreground">
                        <Award className="size-4 text-[hsl(20,100%,70%)]" />
                        {edu.result}
                      </span>
                    )}
                  </div>

                  {edu.highlights.length > 0 && (
                    <ul className="mt-5 list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-muted-foreground">
                      {edu.highlights.map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </FadeIn>
            </li>
          );
        })}
      </ol>
    </PageShell>
  );
}
