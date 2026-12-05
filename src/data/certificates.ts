// ─────────────────────────────────────────────────────────────
// Certificates & achievements — shown in this order. Filled from your résumé.
// Put certificate images (PNG/JPG) in /public/assets/certificates/
// and replace `image` below. Blur your IC number / student ID first.
// ─────────────────────────────────────────────────────────────

export type Certificate = {
  id: number;
  title: string;
  issuer: string;
  /** e.g. "Mar 2026" */
  date: string;
  /** Optional — leave out if the certificate has no description. */
  description?: string;
  /** Image of the certificate. */
  image: string;
  /** Optional link to the official credential / verification page. */
  verifyUrl?: string;
  /** Used for the filter tabs, e.g. "Programming", "Database", "Soft Skills". */
  category: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "WorldSkills Malaysia Belia 2024 — National Final",
    issuer: "Majlis Pertandingan Kemahiran Malaysia (WorldSkills Malaysia)",
    date: "Aug 2024",
    description:
      "Represented Politeknik Mersing in the Web Technologies category at the national final (6–8 August 2024, CIAST Shah Alam). Use Laravel, Vue.js and WordPress also FileZilla to manage and upload files during the competition.",
    image: "/assets/certificates/wsmb-2024-final.png",
    category: "Competition",
  },
  {
    id: 2,
    title: "WorldSkills Malaysia Belia 2024 — Pre-qualification",
    issuer: "Jabatan Pembangunan Kemahiran, Kementerian Sumber Manusia (WorldSkills Malaysia)",
    date: "May 2024",
    description:
      "Participant in the Web Technologies category at the national pre-qualification round (15–16 May 2024, Universiti Teknikal Malaysia Melaka). Use jQuery, JavaScript, HTML and CSS during the competition.",
    image: "/assets/certificates/WSMB-PRA-1.png",
    category: "Competition",
  },
  {
    id: 3,
    title: "Gold Medal — CHIEF'24 (Metrics Bloom)",
    issuer: "Politeknik Mersing",
    date: "Nov 2024",
    description:
      "Gold Medal (Pingat Emas) for Metrics Bloom, our KPI system for Jabatan Penjara Malaysia, at the Career, HEP, Innovation & Entrepreneurship Festival (CHIEF'24) on 6 November 2024.",
    image: "/assets/certificates/cert-spex.jpeg",
    category: "Competition",
  },
  {
    id: 4,
    title: "Silver Medal — iRISE 2025 (Metrics Bloom)",
    issuer: "DIGIT360 & Information Science Studies, Universiti Teknologi MARA (UiTM) Kelantan",
    date: "Jan 2025",
    description:
      "Silver Medal in the Tertiary (Science and Technology) online category for Metrics Bloom at the International Research and Information Science Expo 2025 (iRISE 2025).",
    image: "/assets/certificates/eCERT_SILVER_-_STV137_page-0001.jpg",
    category: "Competition",
  },
  {
    id: 5,
    title: "CAE Cloud Service Associate (CCSA) TVET",
    issuer: "TM Cloud Alpha Edge — TM Technology Services",
    date: "Dec 2024",
    description: "Certificate of proficiency in cloud services, valid 16 December 2024 – 16 December 2026.",
    image: "/assets/certificates/tm-cloud-alpha-edge-ccsa.png",
    category: "Certification",
  },
  {
    id: 6,
    title: "Android Certified Application Developer",
    issuer: "Android ATC (Advanced Training Consultants)",
    date: "May 2024",
    description: "Professional certification in Android application development (Android version 12).",
    image: "/assets/certificates/android-atc-developer.png",
    verifyUrl: "https://www.androidatc.com/_transcript.php",
    category: "Certification",
  },
  {
    id: 7,
    title: "Laravel & PHP Mastery: Build 5 Real-World Projects",
    issuer: "Udemy (Piotr Jura)",
    date: "Dec 2026",
    description: "30.5-hour course building five real-world projects with Laravel and PHP.",
    image: "/assets/certificates/udemy-laravel-php.png",
    verifyUrl: "https://ude.my/UC-eead5635-a863-4d47-9a86-b6bb6747f686",
    category: "Course",
  },
  {
    id: 8,
    title: "The Complete Vue JS Course",
    issuer: "Udemy (Coding Revolution)",
    date: "Dec 2026",
    description: "41.5-hour course covering Vue.js from the fundamentals upwards.",
    image: "/assets/certificates/udemy-vue-js.png",
    verifyUrl: "https://ude.my/UC-76781ffb-b648-4dd3-b1d0-0c307297f844",
    category: "Course",
  },
  {
    id: 9,
    title: "Pertandingan Pengaturcaraan Komputer (PPKomp) 2025 — Honourable Mention",
    issuer: "Fatihah Education Consultants",
    date: "Apr 2025",
    description:
      "Awarded a Certificate of Honourable Mention (Sijil Sanjungan Kehormat) in the middle category (19 April 2025).",
    image: "/assets/certificates/ppkomp-2025.png",
    category: "Competition",
  },
  {
    id: 10,
    title: "Pertandingan Pengaturcaraan Komputer (PPKomp) 2024",
    issuer: "Fatihah Education Consultants & Kulliyyah of ICT, IIUM",
    date: "May 2024",
    description: "Participant in the middle category (11 May 2024), solving programming challenges on HackerRank.",
    image: "/assets/certificates/ppkomp-2024.png",
    category: "Competition",
  },
  {
    id: 11,
    title: "Kursus Pembangunan Sistem Online Dengan PHP",
    issuer: "Softbravo Dot Net",
    date: "Jan 2024",
    description: "Two-day online course (28–29 January 2024, via Zoom) on building online systems with PHP.",
    image: "/assets/certificates/php-online-system-course.png",
    category: "Course",
  },
];
