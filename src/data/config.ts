// ─────────────────────────────────────────────────────────────
// Site-wide settings. Replace every value marked TODO.
// ─────────────────────────────────────────────────────────────
const config = {
  title: "Muhammad Azmi | IT Student & Web Developer",
  description: {
    long: "Muhammad Azmi, a Computer Science student at Universiti Teknikal Malaysia Melaka (UTeM) and web developer working with Laravel, PHP, Vue.js and MySQL. WorldSkills Malaysia Belia 2024 national finalist.",
    short:
      "A passionate IT student with a strong interest in software development and design.",
  },
  keywords: [
    "Muhammad Azmi",
    "portfolio",
    "web developer",
    "Laravel",
    "PHP",
    "Vue.js",
    "MySQL",
    "JavaScript",
    "Tailwind CSS",
  ],
  author: "Muhammad Azmi",
  // the big outlined name in the home-page hero (full name is used everywhere else)
  heroName: "Muhd Azmi",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "IT Student & Web Developer",
  // Contact-form messages are delivered to this address — keep it correct.
  email: "muhdazmi04@gmail.com",
  // Your live website address once deployed (used for SEO links).
  site: "https://your-portfolio.example.com", // TODO

  // GitHub stars button in the header — leave empty to hide it.
  githubUsername: "",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  // Leave a link as "" to hide its icon everywhere on the site.
  social: {
    github: "https://github.com/Azmoii",
    linkedin: "https://www.linkedin.com/in/muhd-azmi-99o0087",
    twitter: "",
    instagram: "",
    facebook: "",
  },
};
export { config };
