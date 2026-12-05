"use client";

import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ExperienceSection = () => {
  return (
    <SectionWrapper
      className="flex flex-col items-center justify-center min-h-[120vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title="Experience"
          desc="My professional journey."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal as before
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {experience.title}
              </CardTitle>
              <div className="text-base font-medium text-muted-foreground">
                {experience.company}
              </div>
            </div>
            <ol className="relative flex flex-col gap-2.5 md:items-end">
              {experience.periods.length > 1 && (
                <span className="absolute left-[3.5px] md:left-auto md:right-[3.5px] top-2 bottom-2 w-px bg-border" />
              )}
              {experience.periods.map((p, i) => {
                const active = p.end === "Present";
                return (
                  <li
                    key={i}
                    className={cn(
                      "relative flex items-center gap-2.5 md:flex-row-reverse font-mono text-xs",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span className="relative flex size-2 shrink-0">
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                      )}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          active
                            ? "bg-emerald-500"
                            : "border border-muted-foreground/50 bg-card"
                        )}
                      />
                    </span>
                    {p.start} - {p.end}
                  </li>
                );
              })}
            </ol>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="list-disc list-outside ml-4 space-y-2 text-base text-muted-foreground leading-relaxed">
            {experience.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
                >
                  {/* mono until card hover -> less noise across 10+ logos */}
                  <img
                    src={skill.icon}
                    alt=""
                    className="w-3.5 h-3.5 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>

          {experience.photos && experience.photos.length > 0 && (
            <ExperiencePhotos photos={experience.photos} />
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

const ExperiencePhotos = ({
  photos,
}: {
  photos: { src: string; caption: string }[];
}) => (
  <div className="space-y-3 border-t border-border pt-5">
    <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
      Photos
    </h4>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {photos.map((photo, i) => (
        <Dialog key={i}>
          <DialogTrigger asChild>
            <button
              className="group/photo text-left"
              aria-label={`View photo: ${photo.caption}`}
            >
              <span className="relative block aspect-video overflow-hidden rounded-lg bg-secondary">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(min-width: 640px) 280px, 50vw"
                  unoptimized={photo.src.endsWith(".svg")}
                  className="object-cover transition-transform duration-500 group-hover/photo:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover/photo:bg-black/40 group-hover/photo:opacity-100">
                  <Expand className="size-6 text-white" />
                </span>
              </span>
              <span className="mt-1.5 block text-xs text-muted-foreground leading-snug">
                {photo.caption}
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl p-3 sm:p-4">
            <DialogTitle className="sr-only">{photo.caption}</DialogTitle>
            <DialogDescription className="sr-only">Experience photo</DialogDescription>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-secondary">
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="896px"
                unoptimized={photo.src.endsWith(".svg")}
                className="object-contain"
              />
            </div>
            <p className="px-1 text-sm text-muted-foreground">{photo.caption}</p>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  </div>
);

export default ExperienceSection;
