import { Tech } from "../types/type";

export const HEADLINE = "Crafting Digital Products From Concept to Code".split(
  " ",
);
export const ACCENT_FROM = 3;
export const HEADING =
  "Turning Ideas Into Thoughtful Digital Experiences".split(" ");
export const BURST_COUNT = 12;

export const TECH_ROWS: Tech[][] = [
  [
    { name: "Java", icon: "/java.svg" },
    { name: "JavaScript", mono: "JS" },
    { name: "TypeScript", mono: "TS" },
    { name: "Python", icon: "/python.svg" },
    { name: "Dart", icon: "/dart.svg" },
    { name: "HTML5", icon: "/html5.svg" },
    { name: "React", icon: "/react.svg" },
    { name: "Next.js", icon: "/nextjs.svg" },
    { name: "Tailwind CSS", icon: "/tailwind-css.svg" },
  ],
  [
    { name: "Laravel", icon: "/laravel.svg" },
    { name: "Flask", icon: "/flask.svg" },
    { name: "Flutter", icon: "/flutter.svg" },
    { name: "PostgreSQL", icon: "/postgresql.svg" },
    { name: "Supabase", icon: "/supabase.svg" },
    { name: "Three.js", mono: "3D" },
    { name: "Motion", mono: "M" },
    { name: "GSAP", mono: "GS" },
  ],
];

export const TECH_COUNT = TECH_ROWS.flat().length;

export const CODE: { text: string; color: string }[][] = [
  [
    { text: "const ", color: "text-violet-300" },
    { text: "fahry", color: "text-sky-300" },
    { text: " = {", color: "text-white/70" },
  ],
  [
    { text: "  role: ", color: "text-white/50" },
    { text: '"Full Stack Developer"', color: "text-emerald-300" },
    { text: ",", color: "text-white/70" },
  ],
  [
    { text: "  loves: ", color: "text-white/50" },
    { text: '["clean code", "intuitive UI"]', color: "text-emerald-300" },
    { text: ",", color: "text-white/70" },
  ],
  [
    { text: "  basedIn: ", color: "text-white/50" },
    { text: '"Indonesia"', color: "text-emerald-300" },
    { text: ",", color: "text-white/70" },
  ],
  [{ text: "};", color: "text-white/70" }],
];
