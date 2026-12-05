// ─────────────────────────────────────────────────────────────
// Projects (Work produced).
// Each project gets its own page at /projects/<slug>.
// Put screenshots in /public/assets/projects/<slug>/.
// ─────────────────────────────────────────────────────────────
import { SkillNames } from "./constants";

export type Project = {
  /** Used in the URL: /projects/<slug>. Lowercase, dashes, no spaces. */
  slug: string;
  title: string;
  /** e.g. "Web App", "Mobile App", "University Project" */
  category: string;
  /** One-sentence summary shown on the project card. */
  summary: string;
  /** Main image shown on cards and at the top of the project page. */
  cover: string;
  /** Extra screenshots shown on the project page, each with an optional caption. */
  screenshots: { src: string; caption?: string }[];
  /** e.g. "Mar – May 2026" */
  date: string;
  /** e.g. "Solo project" or "Team of 4 — backend developer" */
  role: string;
  /** Tech used — pick from the skills in constants.ts so icons match. */
  skills: SkillNames[];
  /** Other tech not in the skills list (APIs, services). Shown as plain chips. */
  tools?: string[];
  /** 1–2 paragraphs: what it is and why you built it. */
  overview: string[];
  /** Key features you built. */
  features: string[];
  /** Optional: a challenge you faced and how you solved it. */
  challenge?: string;
  /** Optional: the result, grade, feedback or what you learned. */
  outcome?: string;
  live?: string;
  github?: string;
  /** Show on the home page (pick up to 3). */
  featured?: boolean;
  /** Still being built: shows an "In progress" badge on the card and page. */
  inProgress?: boolean;
};

const projects: Project[] = [
  {
    slug: "metrics-bloom",
    title: "Metrics Bloom",
    category: "Innovation Project",
    summary: "A secure, web-based KPI system built for Jabatan Penjara Malaysia.",
    // Sample data only; table contents and user names are blurred.
    cover: "/assets/projects/metric_bloom/login.png",
    screenshots: [
      {
        src: "/assets/projects/metric_bloom/super-admin-dash.png",
        caption: "Super Admin dashboard: KPI totals for the whole country, KPIs and institutions per state, and recently registered users.",
      },
      {
        src: "/assets/projects/metric_bloom/admin-dash.png",
        caption: "Admin dashboard: KPI performance and status at a glance, with a full overview of every KPI.",
      },
      {
        src: "/assets/projects/metric_bloom/state-admin-dash.png",
        caption: "State Admin dashboard: KPI progress for each institution in the state, with a detailed KPI overview.",
      },
      {
        src: "/assets/projects/metric_bloom/institution-admin-dash.png",
        caption: "Institution Admin dashboard: the institution's KPIs by status and how far each one has been achieved.",
      },
      {
        src: "/assets/projects/metric_bloom/user-dash.png",
        caption: "User dashboard: a staff member's own assigned KPIs, their progress, and a button to update each one.",
      },
      {
        src: "/assets/projects/metric_bloom/meeting2.png",
        caption: "Demonstrating Metrics Bloom to officers at Jabatan Penjara Malaysia.",
      },
      {
        src: "/assets/projects/metric_bloom/meeting1.png",
        caption: "Our team with our supervisor at Jabatan Penjara Malaysia on the day of the client demo.",
      },
    ],
    date: "2024",
    role: "UI/UX design and system development",
    skills: [SkillNames.LARAVEL, SkillNames.PHP, SkillNames.BOOTSTRAP],
    overview: [
      "Metrics Bloom is a web-based KPI (Key Performance Indicator) system tailored for Jabatan Penjara Malaysia, built as my diploma innovation project for a real client.",
      "It gives the department one secure place to track performance, with access controlled by each user's role. I designed the UI/UX and built the system's functions, using the Laravel framework for the backend and Bootstrap for the frontend.",
    ],
    features: [
      "Secure sign-in with multi-authentication",
      "Role-based access control, so each user only sees and does what their role allows",
      "KPI tracking tailored to Jabatan Penjara Malaysia's needs",
      "Responsive interface built with Bootstrap",
    ],
    // challenge: "[Optional: a difficult problem you faced and how you solved it.]",
    outcome:
      "Won a Gold Medal (Pingat Emas) at the Career, HEP, Innovation & Entrepreneurship Festival (CHIEF'24) at Politeknik Mersing in November 2024, and a Silver Medal at the International Research and Information Science Expo 2025 (iRISE 2025), organised by UiTM Kelantan, in January 2025.",
    featured: true,
  },
  {
    slug: "noxsbrew",
    title: "NOXSBREW",
    category: "Workshop Project",
    summary:
      "An ordering and delivery system for a small café, connected to its Loyverse POS, with AI delivery time estimates.",
    cover: "/assets/projects/noxsbrew/customer-page.png",
    screenshots: [
      {
        src: "/assets/projects/noxsbrew/customer-page.png",
        caption: "Customer ordering page: this week's popular items, the customer's usual orders, and menu categories.",
      },
      {
        src: "/assets/projects/noxsbrew/manager-dash.png",
        caption: "Manager dashboard: open or pause online orders and see which orders are paid, being prepared or ready for pickup.",
      },
      {
        src: "/assets/projects/noxsbrew/rider-page.png",
        caption: "Rider page: a new delivery to accept or decline, with the customer's address on a map and a link to Google Maps.",
      },
    ],
    date: "2026",
    role: "Team of 4 — backend and POS integration",
    inProgress: true,
    skills: [SkillNames.LARAVEL, SkillNames.PHP, SkillNames.MYSQL, SkillNames.BOOTSTRAP, SkillNames.JS],
    tools: ["Loyverse POS API", "Maps API", "Weather API", "OpenAI / Claude API"],
    overview: [
      "NOXSBREW (full title: An Integrated Web-based Café Management System with a Data-Driven Management Decision Support Dashboard) is a web-based ordering and delivery system for a small drinks and cookies café. I'm building it with a team of four for our Workshop 2 project at UTeM.",
      "Small shops like this usually take orders by walk-in, phone or WhatsApp. That leads to missed orders, payments checked by hand and delivery times that are just guesses. Big delivery platforms charge commission the shop can't afford. NOXSBREW gives customers their own place to order and pay online. It also plugs into the POS the shop already uses, so online and in-store sales are recorded together.",
    ],
    features: [
      "Online ordering for pickup or delivery, with a cart and order history",
      "Separate views for customers, cashier, manager, owner and delivery riders",
      "Online payment through a sandbox payment gateway, with automatic payment confirmation",
      "Completed orders sync to Loyverse POS as sales receipts, so nothing is typed in twice",
      "AI delivery time estimates based on distance, weather, time of day and kitchen load, with a rule-based fallback",
      "Rider page for assigned orders and delivery status updates",
      "Sales, payment and delivery reports for the owner",
    ],
    outcome:
      "Proposal approved by the Workshop 2 committee in December 2026. Development is in progress, and the system will be shown at the Workshop II Exhibition.",
    featured: true,
  },
  {
    slug: "gamesource",
    title: "GameSource",
    category: "Personal Project",
    summary: "A game review blog where the admin writes about games they've played and rates them.",
    cover: "/assets/projects/gamesource/gamereview-mainpage.png",
    screenshots: [
      { src: "/assets/projects/gamesource/gamereview-mainpage.png", caption: "Homepage with the featured review slider and the latest review cards." },
      { src: "/assets/projects/gamesource/gamereview-login.png", caption: "Admin sign-in page." },
      { src: "/assets/projects/gamesource/gamereview-article-history.png", caption: "Article list in the admin dashboard, with edit and remove options." },
      { src: "/assets/projects/gamesource/gamereview-article-add.png", caption: "Writing a new review in the article editor." },
    ],
    date: "2025",
    role: "Frontend and backend development",
    skills: [SkillNames.VUE, SkillNames.JS, SkillNames.HTML, SkillNames.CSS],
    tools: ["Firebase"],
    overview: [
      "GameSource is a blog for game reviews. After signing in, the admin writes articles about games they've played recently: what they thought, what worked, what didn't, and a final rating.",
      "I built the frontend in Vue.js and used Firebase for sign-in and for storing users and articles. Visitors can read reviews without an account. Writing, editing and deleting articles all happen in an admin dashboard that only signed-in users can reach.",
    ],
    features: [
      "Sign-in and registration through Firebase Authentication",
      "Admin dashboard with profile, article list and article editor pages",
      "Article editor with bold, italic, headings and bullet lists",
      "Each review has a game name, title, short excerpt, cover image and a 1–5 rating",
      "Edit or remove any published article from the article list",
      "Homepage with a featured article slider and review cards",
      '"Get more articles" button that loads reviews a few at a time instead of all at once',
    ],
    outcome:
      "A working full-stack blog that taught me Vue components and routing, and how to use Firebase for authentication and data storage.",
    featured: true,
  },
];

export default projects;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
