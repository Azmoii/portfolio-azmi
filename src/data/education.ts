// ─────────────────────────────────────────────────────────────
// Academic history — newest first. Filled from your résumé.
// ─────────────────────────────────────────────────────────────

export type Education = {
  id: number;
  /** e.g. "Bachelor of Computer Science (Hons)" */
  qualification: string;
  institution: string;
  location?: string;
  start: string;
  end: string;
  /** e.g. "CGPA 3.75 / 4.00" or "8A 1B" */
  result?: string;
  /** Short highlights: key courses, final-year project, awards, clubs. */
  highlights: string[];
  /** Optional logo in /public/assets/education/ */
  logo?: string;
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    qualification: "Bachelor of Computer Science (Software Development) with Honours",
    institution: "Universiti Teknikal Malaysia Melaka (UTeM)",
    location: "Melaka",
    start: "2025",
    end: "Present",
    highlights: [],
  },
  {
    id: 2,
    qualification: "Diploma in Information Technology (Digital Technology)",
    institution: "Politeknik Mersing Johor",
    location: "Mersing, Johor",
    start: "2022",
    end: "2025",
    result: "CGPA 3.87",
    highlights: [
      "Dean's list for 5 consecutive semesters — CGPA 3.50 and above every semester",
      "Innovation project: Metrics Bloom, a web-based KPI system for Jabatan Penjara Malaysia, which won a Gold Medal at CHIEF'24 and a Silver Medal at the international iRISE 2025 expo",
      "Represented the polytechnic at WorldSkills Malaysia Belia 2024 (national final, Web Technologies)",
      "Competed in Pertandingan Pengaturcaraan Komputer (PPKomp) 2024 at national level",
      "Mentor and coach for later batches of students competing in WSMB Web Technologies",
    ],
  },
  {
    id: 3,
    qualification: "Sijil Pelajaran Malaysia (SPM)",
    institution: "Sekolah Menengah Kebangsaan Taman Desa Jaya",
    location: "Johor",
    start: "2017",
    end: "2022",
    // result: "[e.g. 8A 1B]",  ← uncomment and fill in to show your SPM result
    highlights: [],
  },
];
