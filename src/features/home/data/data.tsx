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
    img: "/pixora.webp",
    iconLists: [
      "/electron.webp",
      "/react.svg",
      "/ts.webp",
      "/tailwind-css.svg",
    ],
    link: "https://github.com/fahrypratama17/Pixora",
  },
  {
    id: 7,
    title: "EcoSnap",
    desc: "AI-powered waste management application featuring image recognition, waste classification, and a point-based recycling system.",
    img: "/ecosnap.webp",
    iconLists: [
      "/kotlin.webp",
      "/jetpack_compose.webp",
      "/golang.webp",
      "/python.svg",
      "/postgresql.svg",
    ],
    link: "https://github.com/fahrypratama17/EcoSnap-FE",
  },
  {
    id: 8,
    title: "Website Desa Sukorame",
    desc: "Responsive village information portal designed to improve public access to community information and digital services.",
    img: "/website_sukorame.webp",
    iconLists: [
      "/nextjs.svg",
      "/ts.webp",
      "/tailwind-css.svg",
      "/supabase.svg",
    ],
    link: "https://github.com/fahrypratama17/website-desa-sukorame",
  },
  {
    id: 9,
    title: "NYC Taxi Data Analytics",
    desc: "End-to-end data pipeline analyzing taxi demand through geospatial clustering, weather integration, and interactive visualization.",
    img: "/NYC_Taxi_Data_Analytics.webp",
    iconLists: ["/python.svg", "/dbt.webp", "/duckdb.webp", "/streamlit.webp"],
    link: "https://github.com/fahrypratama17/NYC-TLC-Yellow-Taxi-Data-Pipeline-Analytics",
  },
  {
    id: 10,
    title: "Arkava",
    desc: "Educational web platform offering structured learning paths for HTML, CSS, and JavaScript fundamentals.",
    img: "/arkava.webp",
    iconLists: ["/nextjs.svg", "/ts.webp", "/tailwind-css.svg"],
    link: "https://github.com/fahrypratama17/Arkava",
  },
  {
    id: 11,
    title: "Lentera",
    desc: "Modular learning platform backend designed with domain-driven architecture, caching, and observability infrastructure.",
    img: "/lentera.webp",
    iconLists: [
      "/nextjs.svg",
      "/ts.webp",
      "/tailwind-css.svg",
      "/golang.webp",
      "/postgresql.svg",
    ],
    link: "https://github.com/fahrypratama17/Lentera",
  },
  {
    id: 12,
    title: "Si Hijau",
    desc: "AI-powered waste management platform featuring waste classification, personalized processing recommendations, environmental impact tracking, and partner discovery.",
    img: "/sihijau.webp",
    iconLists: [
      "/nextjs.svg",
      "/ts.webp",
      "/tailwind-css.svg",
      "/tanstack.webp",
      "/zustand.webp",
    ],
    link: "https://github.com/Ketolak-BCC/si-hijau-fe",
  },
  {
    id: 13,
    title: "SnapTock",
    desc: "Smart inventory management platform featuring purchase receipt scanning, automated product extraction, stock monitoring, and restock recommendations.",
    img: "/snaptock.webp",
    iconLists: [
      "/react.svg",
      "/ts.webp",
      "/tailwind-css.svg",
      "/tanstack.webp",
    ],
    link: "https://github.com/JempolKakiKiri/SnapTock-fe",
  },
  {
    id: 14,
    title: "Geazy",
    desc: "Child nutrition and growth monitoring platform featuring personalized meal recommendations, nutritional intake tracking, growth visualization, and multi-child profile management.",
    img: "/geazy.webp",
    iconLists: [
      "/nextjs.svg",
      "/ts.webp",
      "/tailwind-css.svg",
      "/tanstack.webp",
      "/zustand.webp",
    ],
    link: "https://github.com/Geazyz/geazy-frontend",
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
  {
    id: 4,
    title: "PKKMB & SA - PIT Staff",
    desc: "Contributed as a frontend developer to the official website of PKKMB & SA, a faculty-level orientation program for incoming Computer Science students at Universitas Brawijaya.",
    thumbnail: "/logo-pk2.svg",
  },
  {
    id: 5,
    title: "Hology - Technology Staff",
    desc: "Contributed as a frontend developer for Hology, a national-level technology competition organized by BEM FILKOM Universitas Brawijaya.",
    thumbnail: "/logo-hology.svg",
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
