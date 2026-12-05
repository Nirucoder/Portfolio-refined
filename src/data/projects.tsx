import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiFastapi,
  SiJavascript,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: { title: "Next.js", bg: "black", fg: "white", icon: <RiNextjsFill /> },
  node: { title: "Node.js", bg: "black", fg: "white", icon: <RiNodejsFill /> },
  express: { title: "Express", bg: "black", fg: "white", icon: <SiExpress /> },
  python: { title: "Python", bg: "black", fg: "white", icon: <SiPython /> },
  pytorch: { title: "PyTorch", bg: "black", fg: "white", icon: <SiPytorch /> },
  fastapi: { title: "FastAPI", bg: "black", fg: "white", icon: <SiFastapi /> },
  postgres: { title: "PostgreSQL", bg: "black", fg: "white", icon: <SiPostgresql /> },
  tailwind: { title: "Tailwind", bg: "black", fg: "white", icon: <SiTailwindcss /> },
  js: { title: "JavaScript", bg: "black", fg: "white", icon: <SiJavascript /> },
  ts: { title: "TypeScript", bg: "black", fg: "white", icon: <SiTypescript /> },
  react: { title: "React", bg: "black", fg: "white", icon: <RiReactjsFill /> },
  supabase: { title: "Supabase", bg: "black", fg: "white", icon: <SiSupabase /> },
  streamlit: { title: "Streamlit", bg: "black", fg: "white", icon: <SiStreamlit /> },
};

export type ProjectFilterCategory = "ML" | "Web" | "Data";

export type Project = {
  id: string;
  year: string;
  category: string;
  filterGroup: ProjectFilterCategory;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  src: string;
  hasRealScreenshot: boolean;
  visualVariant?: "drishti" | "crisis" | "explain" | "habitability" | "bike" | "krishi";
  featured?: boolean;
  skills: { frontend: Skill[]; backend: Skill[] };
};

const projects: Project[] = [
  {
    id: "image-classifier",
    year: "2026",
    category: "AI / ML · Vision",
    filterGroup: "ML",
    title: "MedClassify",
    tagline: "Fast, accurate triage for medical documents",
    description:
      "Full-stack medical document classifier sorting prescriptions, lab reports, and scans with EfficientNet-V2 at [[95%+ accuracy]]. Includes a custom handwriting-detection check and CPU optimization cutting inference from 2+ minutes to [[under 500ms]].",
    tags: ["PyTorch", "FastAPI", "PostgreSQL", "SQLAlchemy"],
    links: {
      live: "https://image-classifier-ten.vercel.app/",
      github: "https://github.com/Nirucoder/image-classifier",
    },
    src: "/assets/projects-screenshots/image_classifier.png",
    hasRealScreenshot: true,
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.pytorch, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.postgres],
    },
  },
  {
    id: "striver-sheet-fine-tuned",
    year: "2026",
    category: "Full-Stack Web",
    filterGroup: "Web",
    title: "StudyOS",
    tagline: "DSA, habits, and class schedules in one workspace",
    description:
      "Full-stack student productivity platform uniting Striver DSA tracking, LeetCode progress, and Google Calendar sync. Built with authentication, habit tracking, and real-time analytics backed by cloud persistence.",
    tags: ["React", "Node.js", "Express", "Supabase"],
    links: {
      live: "https://studyos12.vercel.app/",
      github: "https://github.com/Nirucoder/Striver-sheet-fine-tuned",
    },
    src: "/assets/projects-screenshots/striver_sheet.png",
    hasRealScreenshot: true,
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.supabase],
    },
  },
  {
    id: "explain-ml",
    year: "2026",
    category: "Explainable AI",
    filterGroup: "ML",
    title: "EXPLAIN_ML",
    tagline: "Understand model behavior with interactive SHAP insights",
    description:
      "Interactive ML dashboard where users upload datasets, train models, and inspect feature importance without boilerplate code. Visualizes both global model behavior and individual prediction breakdowns using SHAP.",
    tags: ["Python", "Streamlit", "scikit-learn", "SHAP"],
    links: {
      live: "https://explainml-m8tjioxm5jrsmiffjfjgtg.streamlit.app/",
      github: "https://github.com/Nirucoder/EXPLAIN_ML",
    },
    src: "/assets/projects-screenshots/explain_ml.png",
    hasRealScreenshot: false,
    visualVariant: "explain",
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.streamlit],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "afk-drishti",
    year: "2026",
    category: "Computer Vision",
    filterGroup: "ML",
    title: "DRISHTI",
    tagline: "Real-time drone vision for search-and-rescue",
    description:
      "AI-powered drone surveillance system built for rescue operations using real-time human detection. Integrates Roboflow datasets with YOLOv8 and OpenCV, converting detections into GPS coordinates.",
    tags: ["YOLOv8", "OpenCV", "Roboflow"],
    links: {
      live: "https://youtu.be/vQ2rFD8RAWs",
      github: "https://github.com/Nirucoder/AFK_Ultron-Drishti-",
    },
    src: "/assets/projects-screenshots/drishti.png",
    hasRealScreenshot: false,
    visualVariant: "drishti",
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "crisis-connect",
    year: "2025",
    category: "Full-Stack Web",
    filterGroup: "Web",
    title: "Crisis Connect",
    tagline: "Live maps and volunteer coordination for crises",
    description:
      "Emergency response web app featuring live Leaflet mapping, field protocols, and tiered volunteer onboarding. Gives relief agencies a real-time command dashboard to coordinate crisis operations.",
    tags: ["React", "Vite", "Leaflet", "Tailwind"],
    links: {
      live: "https://mellifluous-bubblegum-fedf80.netlify.app/",
      github: "https://github.com/Nirucoder/AFK_Confluence1.0",
    },
    src: "/assets/projects-screenshots/portfolio.png",
    hasRealScreenshot: false,
    visualVariant: "crisis",
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node],
    },
  },
  {
    id: "swiggy-playground",
    year: "2025",
    category: "Data · Forecasting",
    filterGroup: "Data",
    title: "Swiggy Playground",
    tagline: "Delivery demand forecasting with live what-if analytics",
    description:
      "Interactive food-delivery analytics playground combining a live scraper feed with demand forecasting. Explores hourly peak trends and what-if simulations across weather, discounts, and sentiment.",
    tags: ["Python", "Streamlit", "Pandas"],
    links: {
      live: "https://swiggyplayground-rhachstnfgwrzf4wdxy35f.streamlit.app/",
      github: "https://github.com/Nirucoder/Swiggy_playground",
    },
    src: "/assets/projects-screenshots/swiggy_playground.png",
    hasRealScreenshot: true,
    featured: true,
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.streamlit],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "habitability-ranker",
    year: "2025",
    category: "Data · Astrophysics",
    filterGroup: "Data",
    title: "Habitability Ranker",
    tagline: "Rank planets against Earth-like environmental ranges",
    description:
      "Integrates planetary, climate, and soil datasets via REST APIs and computes weighted scores in pandas to rank worlds against Earth's environmental ranges.",
    tags: ["Python", "Pandas", "REST APIs"],
    links: {
      github: "https://github.com/Nirucoder/Playground/blob/main/Round3.py",
    },
    src: "",
    hasRealScreenshot: false,
    visualVariant: "habitability",
    featured: false,
    skills: {
      frontend: [PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "bike-sharing-insider",
    year: "2025",
    category: "Data Science",
    filterGroup: "Data",
    title: "Bike Sharing Insider",
    tagline: "Forecast bike demand across seasons and commute peaks",
    description:
      "Models urban bike-sharing demand across seasonal shifts and peak commuting hours using real-world city datasets.",
    tags: ["Python", "scikit-learn", "Pandas"],
    links: {
      github: "https://github.com/Nirucoder/Bike-sharing_insider",
    },
    src: "",
    hasRealScreenshot: false,
    visualVariant: "bike",
    featured: false,
    skills: {
      frontend: [PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "esummit-krishisevak",
    year: "2025",
    category: "Full-Stack Web",
    filterGroup: "Web",
    title: "KrishiSevak",
    tagline: "Weather and farming services, built for the field",
    description:
      "Agri-tech platform built during E-Summit delivering weather updates and essential farming services through a clean Next.js interface.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    links: {
      live: "https://esummit-krishi-sevak.vercel.app",
      github: "https://github.com/Nirucoder/Esummit_KrishiSevak",
    },
    src: "",
    hasRealScreenshot: false,
    visualVariant: "krishi",
    featured: false,
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.next, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node],
    },
  },
];

export default projects;
