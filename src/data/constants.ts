// order = keycap layout, 5 per row (see keyboard-scene.tsx)
// row 1: web languages · row 2: frameworks & libraries
// row 3: other languages & databases · row 4: tools
export enum SkillNames {
  HTML = "html",
  CSS = "css",
  JS = "js",
  TS = "ts",
  PHP = "php",
  TAILWIND = "tailwind",
  BOOTSTRAP = "bootstrap",
  JQUERY = "jquery",
  VUE = "vue",
  LARAVEL = "laravel",
  PYTHON = "python",
  JAVA = "java",
  CPP = "cpp",
  MYSQL = "mysql",
  SUPABASE = "supabase",
  LARAGON = "laragon",
  XAMPP = "xampp",
  VISUAL_STUDIO = "visualstudio",
  ANDROID_STUDIO = "androidstudio",
  CLAUDE = "claude",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const LOGOS = "/assets/keyboard/logos";

export const SKILLS: Record<SkillNames, Skill> = {
  // ── Row 1: web languages ──
  [SkillNames.HTML]: {
    id: 1,
    name: "html",
    label: "HTML",
    shortDescription: "the skeleton of every page I build 🦴",
    color: "#e34f26",
    icon: `${DEVICON}/html5/html5-original.svg`,
    keyboardIcon: `${LOGOS}/html.svg`,
    keyboardColor: "#e34f26",
  },
  [SkillNames.CSS]: {
    id: 2,
    name: "css",
    label: "CSS",
    shortDescription: "making things look good, one selector at a time 🎨",
    color: "#1572b6",
    icon: `${DEVICON}/css3/css3-original.svg`,
    keyboardIcon: `${LOGOS}/css.svg`,
    keyboardColor: "#1572b6",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "brings my pages to life with interactivity ⚡",
    color: "#f0db4f",
    icon: `${DEVICON}/javascript/javascript-original.svg`,
    keyboardIcon: `${LOGOS}/js.svg`,
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript with types, so bugs get caught early 🔒",
    color: "#007acc",
    icon: `${DEVICON}/typescript/typescript-original.svg`,
    keyboardIcon: `${LOGOS}/ts.svg`,
    keyboardColor: "#008fd5",
  },
  [SkillNames.PHP]: {
    id: 5,
    name: "php",
    label: "PHP",
    shortDescription: "server-side logic that powers dynamic websites 🐘",
    color: "#777bb4",
    icon: `${DEVICON}/php/php-original.svg`,
    keyboardIcon: `${LOGOS}/php.svg`,
    keyboardColor: "#777bb4",
  },

  // ── Row 2: frameworks & libraries ──
  [SkillNames.TAILWIND]: {
    id: 6,
    name: "tailwind",
    label: "Tailwind",
    shortDescription: "utility-first styling for fast, clean layouts 🌬️",
    color: "#38bdf8",
    icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    keyboardIcon: `${LOGOS}/tailwind.svg`,
    keyboardColor: "#00bfd8",
  },
  [SkillNames.BOOTSTRAP]: {
    id: 7,
    name: "bootstrap",
    label: "Bootstrap",
    shortDescription: "responsive layouts and ready-made components 📐",
    color: "#7952b3",
    icon: `${DEVICON}/bootstrap/bootstrap-original.svg`,
    keyboardIcon: `${LOGOS}/bootstrap.svg`,
    keyboardColor: "#7952b3",
  },
  [SkillNames.JQUERY]: {
    id: 8,
    name: "jquery",
    label: "jQuery",
    shortDescription: "quick DOM tricks and AJAX calls, the classic way 💲",
    color: "#0769ad",
    icon: `${DEVICON}/jquery/jquery-original.svg`,
    keyboardIcon: `${LOGOS}/jquery.svg`,
    keyboardColor: "#0769ad",
  },
  [SkillNames.VUE]: {
    id: 9,
    name: "vue",
    label: "Vue.js",
    shortDescription: "reactive, component-based frontends 🟢",
    color: "#41b883",
    icon: `${DEVICON}/vuejs/vuejs-original.svg`,
    keyboardIcon: `${LOGOS}/vue.svg`,
    keyboardColor: "#00b880",
  },
  [SkillNames.LARAVEL]: {
    id: 10,
    name: "laravel",
    label: "Laravel",
    shortDescription: "my go-to PHP framework for full web apps 🧱",
    color: "#ff2d20",
    icon: `${DEVICON}/laravel/laravel-original.svg`,
    keyboardIcon: `${LOGOS}/laravel.svg`,
    keyboardColor: "#ff2d20",
  },

  // ── Row 3: other languages & databases ──
  [SkillNames.PYTHON]: {
    id: 11,
    name: "python",
    label: "Python",
    shortDescription: "scripts, automation and problem solving 🐍",
    color: "#3776ab",
    icon: `${DEVICON}/python/python-original.svg`,
    keyboardIcon: `${LOGOS}/python.svg`,
    keyboardColor: "#3776ab",
  },
  [SkillNames.JAVA]: {
    id: 12,
    name: "java",
    label: "Java",
    shortDescription: "object-oriented programming and Android apps ☕",
    color: "#f89820",
    icon: `${DEVICON}/java/java-original.svg`,
    keyboardIcon: `${LOGOS}/java.svg`,
    keyboardColor: "#e76f00",
  },
  [SkillNames.CPP]: {
    id: 13,
    name: "cpp",
    label: "C++",
    shortDescription: "fast, low-level code and programming fundamentals ⚙️",
    color: "#00599c",
    icon: `${DEVICON}/cplusplus/cplusplus-original.svg`,
    keyboardIcon: `${LOGOS}/cpp.svg`,
    keyboardColor: "#00599c",
  },
  [SkillNames.MYSQL]: {
    id: 14,
    name: "mysql",
    label: "MySQL",
    shortDescription: "relational databases that keep data in order 🐬",
    color: "#4479a1",
    icon: `${DEVICON}/mysql/mysql-original.svg`,
    keyboardIcon: `${LOGOS}/mysql.svg`,
    keyboardColor: "#4479a1",
  },
  [SkillNames.SUPABASE]: {
    id: 15,
    name: "supabase",
    label: "Supabase",
    shortDescription: "Postgres database, auth and storage in one ⚡",
    color: "#3ecf8e",
    icon: `${DEVICON}/supabase/supabase-original.svg`,
    keyboardIcon: `${LOGOS}/supabase.svg`,
    keyboardColor: "#249361",
  },

  // ── Row 4: tools ──
  [SkillNames.LARAGON]: {
    id: 16,
    name: "laragon",
    label: "Laragon",
    shortDescription: "my fast local dev environment for PHP projects 🚀",
    color: "#0e83cd",
    icon: "https://cdn.simpleicons.org/laragon/0E83CD",
    keyboardIcon: `${LOGOS}/laragon.svg`,
    keyboardColor: "#0e83cd",
  },
  [SkillNames.XAMPP]: {
    id: 17,
    name: "xampp",
    label: "XAMPP",
    shortDescription: "Apache, MySQL and PHP running locally 🖥️",
    color: "#fb7a24",
    icon: "https://cdn.simpleicons.org/xampp/FB7A24",
    keyboardIcon: `${LOGOS}/xampp.svg`,
    keyboardColor: "#fb7a24",
  },
  [SkillNames.VISUAL_STUDIO]: {
    id: 18,
    name: "visualstudio",
    label: "Visual Studio",
    shortDescription: "full-featured IDE for C++ and .NET work 🛠️",
    color: "#5c2d91",
    icon: `${DEVICON}/visualstudio/visualstudio-original.svg`,
    keyboardIcon: `${LOGOS}/visualstudio.svg`,
    keyboardColor: "#5c2d91",
  },
  [SkillNames.ANDROID_STUDIO]: {
    id: 19,
    name: "androidstudio",
    label: "Android Studio",
    shortDescription: "where I build and test Android apps 📱",
    color: "#3ddc84",
    icon: `${DEVICON}/androidstudio/androidstudio-original.svg`,
    keyboardIcon: `${LOGOS}/androidstudio.svg`,
    keyboardColor: "#20a464",
  },
  [SkillNames.CLAUDE]: {
    id: 20,
    name: "claude",
    label: "Claude",
    shortDescription: "AI pair programmer for ideas and debugging 🤖",
    color: "#d97757",
    icon: "https://cdn.simpleicons.org/claude/D97757",
    keyboardIcon: `${LOGOS}/claude.svg`,
    keyboardColor: "#d97757",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
  /**
   * Optional photos shown under the card (click to enlarge).
   * Put files in /public/assets/experience/<folder>/ — e.g. you at the office,
   * your work in progress, the team, or your completion letter (blur private info).
   */
  photos?: { src: string; caption: string }[];
};

// Work experience — newest first. PLACEHOLDER content.
// Write 3–5 bullets per job focused on what you did and the result.
export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Jan 2025", end: "May 2025" }],
    title: "Software Development Intern (Industrial Training)",
    company: "Rapid Solutions Technology Sdn Bhd · Cyberjaya, Selangor",
    description: [
      "Completed 20 weeks of industrial training at a software company whose clients include TM, PETRONAS, BSN, PUSPAKOM and Tabung Haji.",
      "Learned TypeScript and Vue.js on the job, then modify the admin page for Monthley, the company's in-house billing portal. Tested the changed with the back-end.",
      "Designed and built Monthley's responsive landing page with HTML, CSS, Bootstrap and Swiper.js. Took the brief from the team, got my mock-up approved by my supervisor, then refined it for mobile after feedback.",
      "Built a prototype AI support chatbot for Monthley using Retrieval-Augmented Generation (RAG).",
      "Worked in an Agile team, using GitHub for version control and collaboration.",
    ],
    skills: [
      SkillNames.VUE,
      SkillNames.TS,
      SkillNames.HTML,
      SkillNames.CSS,
      SkillNames.BOOTSTRAP,
      SkillNames.PYTHON,
      SkillNames.SUPABASE,
      SkillNames.LARAGON,
    ],
    // Photos live in /public/assets/experience/internship/ — add or remove lines as needed.
    photos: [
      {
        src: "/assets/experience/internship/monthley-description.png",
        caption: "Monthley — the company's billing platform I worked on during my internship",
      },
      {
        src: "/assets/experience/internship/monthley-landing-page.png",
        caption: "The Monthley landing page I designed and built",
      },
      {
        src: "/assets/experience/internship/monthley-client-page.png",
        caption: "Works on the admin page front-end side",
      },
      {
        src: "/assets/experience/internship/monthley-rag-chatbot.png",
        caption: "My RAG AI chatbot prototype answering a question about Monthley (testing in front-end)",
      },
    ],
  },
  {
    id: 2,
    // two stints at the same job -> one card with both periods (newest first)
    periods: [
      { start: "Aug 2026", end: "Sep 2026" },
      { start: "Jul 2025", end: "Sep 2025" },
    ],
    title: "Crew Member (Part-time)",
    company: "Famous Amos · Toppen Shopping Centre, Johor Bahru",
    // DRAFT — check each point matches what you actually did and edit freely.
    description: [
      "Served customers at the counter, recommended products and handled payments accurately.",
      "Baked and packed cookies in store, following the outlet's product and food-safety standards.",
      "Kept the outlet clean, restocked and well presented throughout each shift.",
    ],
    skills: [],
    photos: [
      { src: "/assets/experience/famous-amos/opening.jpeg", caption: "Set up kiosk for opening" },
      { src: "/assets/experience/famous-amos/packing.jpeg", caption: "Wrapping festive gift sets for customers" },
      { src: "/assets/experience/famous-amos/closing.jpeg", caption: "Cleaning at closing time" },
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
