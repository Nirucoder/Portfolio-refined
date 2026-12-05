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
  image: string;
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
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
      "A full-stack medical document classifier that sorts prescriptions, lab reports, and scans with EfficientNet-V2 at [[95%+ accuracy]]. A handwriting-detection check adds another signal to the document workflow, while CPU-focused inference work cut processing from 2+ minutes to [[under 500ms]]. The app brings these classification results together through a FastAPI service and a PostgreSQL-backed interface.",
    tags: ["PyTorch", "FastAPI", "PostgreSQL", "SQLAlchemy"],
    image: "/projects/medclassify.svg",
    links: {
      live: "https://image-classifier-ten.vercel.app/",
      github: "https://github.com/Nirucoder/image-classifier",
    },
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
      "A full-stack student workspace that brings Striver DSA tracking, LeetCode progress, and Google Calendar sync into one place. Authentication, habit tracking, and real-time analytics connect study goals with day-to-day routines, with cloud persistence keeping progress available across sessions. The interface is built around a practical mix of learning, planning, and progress review rather than separate tools.",
    tags: ["React", "Node.js", "Express", "Supabase"],
    image: "/projects/studyos.svg",
    links: {
      live: "https://studyos12.vercel.app/",
      github: "https://github.com/Nirucoder/Striver-sheet-fine-tuned",
    },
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
      "An interactive machine-learning dashboard for uploading datasets, training models, and exploring feature importance without a large amount of setup code. SHAP views connect the overall patterns learned by a model with the factors behind an individual prediction, making both global behavior and local explanations available in the same workflow. The Streamlit interface keeps the process focused on inspecting results and comparing model behavior.",
    tags: ["Python", "Streamlit", "scikit-learn", "SHAP"],
    image: "/projects/explain-ml.svg",
    links: {
      live: "https://explainml-m8tjioxm5jrsmiffjfjgtg.streamlit.app/",
      github: "https://github.com/Nirucoder/EXPLAIN_ML",
    },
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
      "A drone-vision system designed around search-and-rescue work, using YOLOv8 and OpenCV to detect people in live footage. Roboflow datasets support the detection workflow, and the system converts detections into GPS coordinates so visual findings can be related to locations on the ground. The project connects computer-vision output with information that can support field response.",
    tags: ["YOLOv8", "OpenCV", "Roboflow"],
    image: "/projects/drishti.svg",
    links: {
      live: "https://youtu.be/vQ2rFD8RAWs",
      github: "https://github.com/Nirucoder/AFK_Ultron-Drishti-",
    },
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
      "An emergency-response web app combining live Leaflet maps, field protocols, and tiered volunteer onboarding. Its command dashboard gives relief agencies a shared view for coordinating crisis operations, while map-based information helps teams understand where reports and response activity are concentrated. The project brings coordination tools and operational guidance into one interface.",
    tags: ["React", "Vite", "Leaflet", "Tailwind"],
    image: "/projects/crisis-connect.svg",
    links: {
      live: "https://mellifluous-bubblegum-fedf80.netlify.app/",
      github: "https://github.com/Nirucoder/AFK_Confluence1.0",
    },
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
      "An interactive food-delivery analytics playground that pairs a live scraper feed with demand forecasting. Hourly views make peak patterns easier to inspect, and what-if controls explore how weather, discounts, and sentiment relate to demand. The Streamlit workflow is built for comparing scenarios and reviewing the effect of changing one input at a time.",
    tags: ["Python", "Streamlit", "Pandas"],
    image: "/assets/projects-screenshots/swiggy_playground.png",
    links: {
      live: "https://swiggyplayground-rhachstnfgwrzf4wdxy35f.streamlit.app/",
      github: "https://github.com/Nirucoder/Swiggy_playground",
    },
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
      "A data-analysis project that combines planetary, climate, and soil information collected through REST APIs. Pandas is used to calculate weighted scores and compare candidate worlds against Earth-like environmental ranges, turning several different measurements into a consistent ranking. The result is intended as a way to explore relative habitability indicators, not as a definitive claim about life.",
    tags: ["Python", "Pandas", "REST APIs"],
    image: "/projects/habitability-ranker.svg",
    links: {
      github: "https://github.com/Nirucoder/Playground/blob/main/Round3.py",
    },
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
      "A demand-analysis project using real-world city datasets to examine how bike-sharing usage changes across seasons and commuting peaks. The forecasting workflow compares patterns over time to help surface when demand tends to rise or fall, giving the data a practical context for understanding urban bike use. Python, scikit-learn, and pandas support the analysis.",
    tags: ["Python", "scikit-learn", "Pandas"],
    image: "/assets/projects-screenshots/bike_sharing.png",
    links: {
      github: "https://github.com/Nirucoder/Bike-sharing_insider",
    },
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
      "An agri-tech platform built during E-Summit to bring weather updates and essential farming services into a clear web experience. Its Next.js interface is designed to make the available information straightforward to browse, with a focus on practical use in a farming context. The project pairs a lightweight frontend with the core services represented in its interface.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/assets/projects-screenshots/krishi_sevak.png",
    links: {
      live: "https://esummit-krishi-sevak.vercel.app",
      github: "https://github.com/Nirucoder/Esummit_KrishiSevak",
    },
    featured: false,
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.next, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node],
    },
  },
];

export default projects;
