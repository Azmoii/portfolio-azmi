// ─────────────────────────────────────────────────────────────
// About Me + Personal Qualities + Contact details.
// Filled from your résumé — anything in [brackets] still needs your input.
// ─────────────────────────────────────────────────────────────

export type PersonalDetail = { label: string; value: string };

export type Quality = {
  title: string;
  /** One short sentence describing the quality. */
  description: string;
  /** A real example that proves it — this is what makes it convincing. */
  example: string;
  /** Icon name — one of the keys in QUALITY_ICONS (src/app/about/page.tsx). */
  icon: "users" | "puzzle" | "message" | "clock" | "sparkles" | "book" | "target" | "heart";
};

export type ContactDetail = {
  label: string;
  value: string;
  /** Optional link, e.g. "mailto:…", "tel:…" or a profile URL. */
  href?: string;
  icon: "mail" | "phone" | "map" | "linkedin" | "github" | "clock";
};

export const PROFILE = {
  /** Photo on the About page — file lives in /public/assets/. */
  photo: "/assets/azmi.jpg",
  /** 2–3 short paragraphs about you. */
  bio: [
    "Hi! I'm Muhammad Azmi, a Computer Science (Software Development) student at Universiti Teknikal Malaysia Melaka (UTeM), with a Diploma in IT from Politeknik Mersing Johor, and a strong interest in software development and design.",
    "I work across the full stack — Laravel and PHP on the backend, Vue.js, jQuery and Bootstrap on the frontend, and MySQL for data — and I'm always keen to learn and explore new things in IT.",
    "I've represented my polytechnic at national-level competitions, including the WorldSkills Malaysia Belia 2024 final in Web Technologies, and was on the dean's list for five consecutive semesters. I now mentor and coach the next batches of students competing in WSMB Web Technologies.",
  ],
  personalDetails: [
    { label: "Full name", value: "Muhammad Azmi bin M Muchlis" },
    { label: "Location", value: "Ulu Tiram, Johor, Malaysia" },
    { label: "Languages", value: "Malay (native), English (highly proficient)" },
    { label: "Education", value: "Bachelor of Computer Science (Software Development), UTeM" },
    { label: "Certifications", value: "Android Certified Application Developer, TM Cloud Service Associate (CCSA)" },
    { label: "Open to", value: "[e.g. Internships, Junior Web Developer roles]" },
  ] as PersonalDetail[],
  interests: ["Software development", "UI/UX design", "Web technologies", "Competitive programming"],

  /** Your five strengths from the résumé, each backed by an example from it. */
  qualities: [
    {
      title: "Critical Thinking",
      icon: "puzzle",
      description: "I break problems down and work through them logically, even under pressure.",
      example: "Reached the national final of WorldSkills Malaysia Belia 2024 (Web Technologies), solving timed tasks with Laravel, Vue.js and WordPress.",
    },
    {
      title: "Creativity",
      icon: "sparkles",
      description: "I enjoy designing interfaces that are clear and pleasant to use.",
      example: "Designed the UI/UX for Metrics Bloom, a KPI system for Jabatan Penjara Malaysia, as well as building its features.",
    },
    {
      title: "Flexibility",
      icon: "target",
      description: "I adapt quickly to new tools, stacks and requirements.",
      example: "Competed with jQuery, JavaScript, HTML and CSS in the WSMB pre-qualifier, then switched to Laravel, Vue.js and WordPress for the national final.",
    },
    {
      title: "Time Management",
      icon: "clock",
      description: "I plan my work so I can keep high standards across many commitments.",
      example: "Made the dean's list for five consecutive semesters (CGPA 3.50+ every semester) while training for national competitions.",
    },
    {
      title: "Active Listening",
      icon: "message",
      description: "I pay close attention to what people need before I start building.",
      example: "Turned Jabatan Penjara Malaysia's requirements into Metrics Bloom's secure, role-based access design.",
    },
  ] as Quality[],

  /** Shown on the Contact page. Only include what you're happy to make public. */
  contactDetails: [
    { label: "Email", value: "muhdazmi04@gmail.com", href: "mailto:muhdazmi04@gmail.com", icon: "mail" },
    { label: "LinkedIn", value: "linkedin.com/in/muhd-azmi-99o0087", href: "https://www.linkedin.com/in/muhd-azmi-99o0087", icon: "linkedin" },
    { label: "GitHub", value: "github.com/Azmoii", href: "https://github.com/Azmoii", icon: "github" },
    { label: "Location", value: "Ulu Tiram, Johor, Malaysia", icon: "map" },
  ] as ContactDetail[],
};
