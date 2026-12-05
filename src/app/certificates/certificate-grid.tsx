"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, CalendarDays, Expand, ExternalLink } from "lucide-react";
import type { Certificate } from "@/data/certificates";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function CertificateGrid({ certificates }: { certificates: Certificate[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(certificates.map((c) => c.category)))],
    [certificates]
  );
  const [active, setActive] = useState("All");
  const shown = active === "All" ? certificates : certificates.filter((c) => c.category === active);

  return (
    <>
      {/* Filter tabs — only shown when there's more than one category */}
      {categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                active === cat
                  ? "border-[hsl(20,100%,70%)] bg-[hsl(20,100%,70%)] text-black"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((cert) => (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm"
            >
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-secondary text-left"
                    aria-label={`View ${cert.title} full size`}
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      unoptimized={cert.image.endsWith(".svg")}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                      <Expand className="size-7 text-white" />
                    </span>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-3 sm:p-4">
                  <DialogTitle className="sr-only">{cert.title}</DialogTitle>
                  <DialogDescription className="sr-only">
                    {cert.issuer}, {cert.date}
                  </DialogDescription>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="896px"
                      unoptimized={cert.image.endsWith(".svg")}
                      className="object-contain"
                    />
                  </div>
                </DialogContent>
              </Dialog>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] uppercase tracking-widest text-[hsl(20,100%,70%)]">
                  {cert.category}
                </span>
                <h2 className="mt-1 font-display text-lg font-bold text-foreground">{cert.title}</h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="size-4" /> {cert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-4" /> {cert.date}
                  </span>
                </p>
                {cert.description && (
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>
                )}
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Verify credential <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
