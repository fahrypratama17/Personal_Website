import { Folder, Home, Phone, Route } from "lucide-react";

export const EMAIL = "m.fahry.pratama.putra@gmail.com";

export const navItems = [
  { name: "Home", link: "/", icon: <Home /> },
  { name: "Project", link: "/#project", icon: <Folder /> },
  { name: "Journey", link: "/#journey", icon: <Route /> },
  { name: "Contact", link: "/#contact", icon: <Phone /> },
];

export const projects = [
  {
    id: 1,
    title: "Library System Management",
    desc: "Library management desktop application developed using Java, Swing GUI, and OOP principles.",
    img: "/library_management.svg",
    iconLists: ["/java.svg"],
    link: "https://github.com/HUB37T/Projek-Akhir",
  },
  {
    id: 2,
    title: "Senandika",
    desc: "AI-powered self-expression platform built with Next.js, React, and conversational AI.",
    img: "/senandika.svg",
    iconLists: ["/nextjs.svg", "/react.svg"],
    link: "https://senandika-seven.vercel.app/",
  },
  {
    id: 3,
    title: "Pangantara",
    desc: "Next.js-based platform streamlining ingredient procurement between SPPG and suppliers.",
    img: "/pangantara.svg",
    iconLists: ["/nextjs.svg", "/postgresql.svg"],
    link: "https://pangantara.vercel.app/",
  },
  {
    id: 4,
    title: "FilkomEvent",
    desc: "University event management platform built with Laravel for discovery, registration, and participant management.",
    img: "/filkomevent.svg",
    iconLists: [
      "/html5.svg",
      "/tailwind-css.svg",
      "/laravel.svg",
      "/postgresql.svg",
    ],
    link: "https://filkomevent-production.up.railway.app/",
  },
  {
    id: 5,
    title: "Pendar",
    desc: "Cross-platform mental health app using Flutter and XGBoost for burnout prediction.",
    img: "/pendar.svg",
    iconLists: [
      "/flutter.svg",
      "/dart.svg",
      "/python.svg",
      "/flask.svg",
      "/supabase.svg",
    ],
    link: "https://github.com/fahrypratama17/Pendar",
  },
  {
    id: 6,
    title: "Pixora",
    desc: "Desktop image processing toolkit featuring batch conversion, compression, and resizing with offline processing.",
    img: "/pixora.svg",
    iconLists: [
      "/electron.svg",
      "/react.svg",
      "/typescript.svg",
      "/tailwind-css.svg",
    ],
    link: "https://github.com/fahrypratama17/Pixora",
  },
  {
    id: 7,
    title: "EcoSnap",
    desc: "AI-powered waste management application featuring image recognition, waste classification, and a point-based recycling system.",
    img: "/ecosnap.svg",
    iconLists: [
      "/kotlin.svg",
      "/jetpack-compose.svg",
      "/go.svg",
      "/python.svg",
      "/postgresql.svg",
    ],
    link: "https://github.com/fahrypratama17/EcoSnap-FE",
  },
  {
    id: 8,
    title: "StudyTrack",
    desc: "Academic productivity platform for managing courses, assignments, deadlines, and learning progress.",
    img: "/studytrack.svg",
    iconLists: [
      "/react.svg",
      "/typescript.svg",
      "/express.svg",
      "/postgresql.svg",
      "/docker.svg",
    ],
    link: "https://github.com/fahrypratama17/StudyTrack",
  },
  {
    id: 9,
    title: "Desa Sukorame",
    desc: "Responsive village information portal designed to improve public access to community information and digital services.",
    img: "/sukorame.svg",
    iconLists: ["/nextjs.svg", "/typescript.svg", "/tailwind-css.svg"],
    link: "https://github.com/fahrypratama17/website-desa-sukorame",
  },
  {
    id: 10,
    title: "NYC Taxi Data Analytics",
    desc: "End-to-end data pipeline analyzing taxi demand through geospatial clustering, weather integration, and interactive visualization.",
    img: "/nyc-taxi.svg",
    iconLists: ["/python.svg", "/dbt.svg", "/duckdb.svg", "/streamlit.svg"],
    link: "https://github.com/fahrypratama17/NYC-TLC-Yellow-Taxi-Data-Pipeline-Analytics",
  },
  {
    id: 11,
    title: "Data Science Mini Bootcamp",
    desc: "Interactive event website featuring immersive visual storytelling and animated learning roadmaps for a data science bootcamp.",
    img: "/dsmbc.svg",
    iconLists: ["/react.svg", "/typescript.svg"],
    link: "https://github.com/fahrypratama17/dsmbc-preview",
  },
  {
    id: 12,
    title: "Arkava",
    desc: "Educational web platform offering structured learning paths for HTML, CSS, and JavaScript fundamentals.",
    img: "/arkava.svg",
    iconLists: ["/nextjs.svg", "/typescript.svg", "/tailwind-css.svg"],
    link: "https://github.com/fahrypratama17/Arkava",
  },
  {
    id: 13,
    title: "FileFlow",
    desc: "Desktop productivity application designed for file organization, batch renaming, and storage visualization.",
    img: "/fileflow.svg",
    iconLists: ["/electron.svg", "/react.svg", "/typescript.svg"],
    link: "https://github.com/fahrypratama17/FileFlow",
  },
  {
    id: 14,
    title: "Lentera",
    desc: "Modular learning platform backend designed with domain-driven architecture, caching, and observability infrastructure.",
    img: "/lentera.svg",
    iconLists: [
      "/go.svg",
      "/postgresql.svg",
      "/redis.svg",
      "/docker.svg",
      "/grafana.svg",
      "/prometheus.svg",
    ],
    link: "https://github.com/fahrypratama17/Lentera",
  },
  {
    id: 15,
    title: "Celestia",
    desc: "Interactive astronomy website exploring planets, observatories, and celestial phenomena through engaging visual experiences.",
    img: "/celestia.svg",
    iconLists: ["/nextjs.svg", "/typescript.svg", "/tailwind-css.svg"],
    link: "https://github.com/fahrypratama17/Celestia",
  },
  {
    id: 16,
    title: "Merx",
    desc: "Modern marketplace frontend designed to simplify product discovery and the buying and selling experience.",
    img: "/merx.svg",
    iconLists: ["/nextjs.svg", "/typescript.svg", "/tailwind-css.svg"],
    link: "https://github.com/fahrypratama17/Merx",
  },
  {
    id: 17,
    title: "Component UI",
    desc: "Collection of reusable, responsive, and interactive user interface components built with native web technologies.",
    img: "/component-ui.svg",
    iconLists: ["/html5.svg", "/css3.svg", "/javascript.svg"],
    link: "https://github.com/fahrypratama17/Component_UI",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "HMDTIF - Front End",
    desc: "Collaborated on developing and maintaining the official website of the Informatics Engineering Student Association, Universitas Brawijaya.",
    thumbnail: "/hmdtif.svg",
  },
  {
    id: 2,
    title: "Intrivia - Front End",
    desc: "Collaborated on building and maintaining the official onboarding website for incoming Informatics Engineering students at Universitas Brawijaya.",
    thumbnail: "/intrivia.svg",
  },
  {
    id: 3,
    title: "BCC - Front End",
    desc: "Collaborated on developing various projects within BCC while also serving as a Talent Development member, supporting skill growth and learning initiatives for fellow members.",
    thumbnail: "/bcc.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/github.svg",
    link: "https://github.com/fahrypratama17",
  },
  {
    id: 2,
    img: "/instagram.svg",
    link: "https://instagram.com/fahrypp",
  },
  {
    id: 3,
    img: "/linkedin.svg",
    link: "https://www.linkedin.com/in/muhamad-fahry-pratama-putra-05a2a8322/",
  },
];
