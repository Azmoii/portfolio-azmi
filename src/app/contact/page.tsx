import { Clock, Github, Linkedin, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { config } from "@/data/config";
import { PROFILE, type ContactDetail } from "@/data/profile";
import { FadeIn, PageHeader, PageShell } from "@/components/page/page-shell";
import ContactForm from "@/components/ContactForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: `Contact | ${config.author}`,
  description: `Contact details for ${config.author}.`,
};

const CONTACT_ICONS: Record<ContactDetail["icon"], LucideIcon> = {
  mail: Mail,
  phone: Phone,
  map: MapPin,
  linkedin: Linkedin,
  github: Github,
  clock: Clock,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s work
            <br />
            together
          </>
        }
        description="Have an opportunity, a project or just a question? Reach me through any of these, or send a message with the form."
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* ── Contact details ── */}
        <FadeIn>
          <h2 className="font-display text-xl font-bold text-foreground mb-6">Contact Details</h2>
          <ul className="space-y-3">
            {PROFILE.contactDetails.map((d) => {
              const Icon = CONTACT_ICONS[d.icon] ?? Mail;
              const body = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[hsl(20,100%,70%)]/10 text-[hsl(20,100%,70%)]">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                      {d.label}
                    </span>
                    <span className="block truncate font-medium text-foreground">{d.value}</span>
                  </span>
                </>
              );
              const cls =
                "flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm";
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener"
                      className={cls + " transition-colors hover:border-[hsl(20,100%,70%)]/40"}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeIn>

        {/* ── Contact form ── */}
        <FadeIn delay={0.1}>
          <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-3xl">Send a message</CardTitle>
              <CardDescription>I&apos;ll get back to you by email.</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </PageShell>
  );
}
