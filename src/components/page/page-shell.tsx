"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Accent used across the inner pages (matches the blog page). */
export const ACCENT = "hsl(20,100%,70%)";

/** Wrapper for every inner page: decorative glow + consistent spacing. */
export function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-screen font-sans">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[hsl(20,100%,70%)]/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[hsl(20,100%,70%)]/[0.03] blur-[100px]" />
      </div>
      <div className={cn("container mx-auto px-4 pt-32 pb-24 max-w-6xl", className)}>
        {children}
      </div>
    </div>
  );
}

/** Eyebrow label + big title + optional intro text. */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16 md:mb-20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 max-w-[60px] bg-[hsl(20,100%,70%)]" />
        <span className="text-[hsl(20,100%,70%)] text-sm font-medium tracking-[0.2em] uppercase">
          {eyebrow}
        </span>
      </div>
      <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
        {title}
      </h1>
      {description && (
        <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </motion.header>
  );
}

/** Section heading inside a page (e.g. "Personal Qualities"). */
export function SubHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display scroll-mt-28 text-2xl md:text-4xl font-bold tracking-tight text-foreground mb-8"
    >
      {children}
    </h2>
  );
}

/** Fades content up when it scrolls into view. */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Small pill showing a skill icon + label, using the shared SKILLS data. */
export function SkillChip({ label, icon }: { label: string; icon?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/30 px-3 py-1 text-xs text-muted-foreground">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {icon && <img src={icon} alt="" className="w-3.5 h-3.5 object-contain" />}
      {label}
    </span>
  );
}
