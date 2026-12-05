import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import { EDUCATION } from "@/data/education";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map(
    (p) => `- [${p.title}](${config.site}/projects/${p.slug}): ${p.category} — ${p.summary}`
  );

  const education = EDUCATION.map(
    (e) => `- ${e.qualification}, ${e.institution} (${e.start} - ${e.end})`
  );

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const social = Object.entries(config.social)
    .filter(([, url]) => url)
    .map(([name, url]) => `- ${name}: ${url}`);

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Education",
    "",
    ...education,
    "",
    "## Experience",
    "",
    ...experience,
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Pages",
    "",
    `- [About](${config.site}/about)`,
    `- [Certificates](${config.site}/certificates)`,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    `- Email: ${config.email.replace("@", "(at)")}`,
    `- Contact page: ${config.site}/contact`,
    ...social,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
