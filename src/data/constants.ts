export enum SkillNames {
  PYTHON = "python",
  CPP = "cpp",
  C = "c",
  JAVA = "java",
  TS = "ts",
  JS = "js",
  PYTORCH = "pytorch",
  OPENCV = "opencv",
  SCIKIT = "scikit",
  PANDAS = "pandas",
  NUMPY = "numpy",
  FASTAPI = "fastapi",
  NEXTJS = "nextjs",
  REACT = "react",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  STREAMLIT = "streamlit",
  POSTGRES = "postgres",
  SQLITE = "sqlite",
  SUPABASE = "supabase",
  FIREBASE = "firebase",
  DOCKER = "docker",
  GIT = "git",
  GITHUB = "github",
  VERCEL = "vercel",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "ML pipelines, FastAPI backends, and data processing.",
    color: "#3572A5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.CPP]: {
    id: 2,
    name: "cpp",
    label: "C++",
    shortDescription: "Systems programming and algorithmic problem solving.",
    color: "#00599C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  [SkillNames.C]: {
    id: 3,
    name: "c",
    label: "C",
    shortDescription: "Low-level fundamentals and memory-aware coding.",
    color: "#A8B9CC",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  },
  [SkillNames.JAVA]: {
    id: 4,
    name: "java",
    label: "Java",
    shortDescription: "Object-oriented design and DSA.",
    color: "#ED8B00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.TS]: {
    id: 5,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Type-safe full-stack web applications.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.JS]: {
    id: 6,
    name: "js",
    label: "JavaScript",
    shortDescription: "Modern frontend and Node.js engineering.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.PYTORCH]: {
    id: 7,
    name: "pytorch",
    label: "PyTorch",
    shortDescription: "Deep learning and EfficientNet-V2 vision pipelines.",
    color: "#EE4C2C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
  [SkillNames.OPENCV]: {
    id: 8,
    name: "opencv",
    label: "OpenCV",
    shortDescription: "Real-time human detection and computer vision.",
    color: "#5C3EE8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  [SkillNames.SCIKIT]: {
    id: 9,
    name: "scikit",
    label: "scikit-learn",
    shortDescription: "Classical ML modeling, evaluation, and pipelines.",
    color: "#F7931E",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  },
  [SkillNames.PANDAS]: {
    id: 10,
    name: "pandas",
    label: "Pandas",
    shortDescription: "Data normalization, aggregation, and feature work.",
    color: "#150458",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  [SkillNames.NUMPY]: {
    id: 11,
    name: "numpy",
    label: "NumPy",
    shortDescription: "Fast vectorized numerical computing.",
    color: "#013243",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
  [SkillNames.FASTAPI]: {
    id: 12,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "High-speed async ML serving and REST APIs.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 13,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "Production full-stack React apps.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.REACT]: {
    id: 14,
    name: "react",
    label: "React",
    shortDescription: "Interactive dashboards and web clients.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 15,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Utility-first responsive UI systems.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  [SkillNames.NODEJS]: {
    id: 16,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Server-side APIs and backend services.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 17,
    name: "express",
    label: "Express",
    shortDescription: "REST API routing and middleware.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.STREAMLIT]: {
    id: 18,
    name: "streamlit",
    label: "Streamlit",
    shortDescription: "Interactive ML and explainability dashboards.",
    color: "#FF4B4B",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 19,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Relational persistence for production apps.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.SQLITE]: {
    id: 20,
    name: "sqlite",
    label: "SQLite",
    shortDescription: "Lightweight local & embedded databases.",
    color: "#003B57",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
  },
  [SkillNames.SUPABASE]: {
    id: 21,
    name: "supabase",
    label: "Supabase",
    shortDescription: "Auth, Postgres, and clinical RAG retrieval.",
    color: "#3ECF8E",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  },
  [SkillNames.FIREBASE]: {
    id: 22,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Realtime sync and authentication.",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  [SkillNames.DOCKER]: {
    id: 23,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerized model serving.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.GIT]: {
    id: 24,
    name: "git",
    label: "Git",
    shortDescription: "Version control and clean workflows.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 25,
    name: "github",
    label: "GitHub",
    shortDescription: "Open-source repositories and collaboration.",
    color: "#181717",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 26,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Fast frontend and serverless deployments.",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};

export const SKILL_GROUPS: {
  title: string;
  accent: "cyan" | "coral" | "gold";
  items: SkillNames[];
  extraBadges: string[];
}[] = [
  {
    title: "AI & Machine Learning",
    accent: "cyan",
    items: [
      SkillNames.PYTORCH,
      SkillNames.OPENCV,
      SkillNames.SCIKIT,
      SkillNames.PANDAS,
      SkillNames.NUMPY,
      SkillNames.STREAMLIT,
    ],
    extraBadges: [
      "YOLOv8",
      "Roboflow",
      "SHAP",
      "Med42-v2 (70B)",
      "Llama 3.1",
      "RAG",
    ],
  },
  {
    title: "Languages & Frontend",
    accent: "gold",
    items: [
      SkillNames.CPP,
      SkillNames.C,
      SkillNames.JAVA,
      SkillNames.TS,
      SkillNames.JS,
      SkillNames.REACT,
      SkillNames.NEXTJS,
      SkillNames.TAILWIND,
    ],
    extraBadges: [],
  },
  {
    title: "Backend & Databases",
    accent: "cyan",
    items: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.POSTGRES,
      SkillNames.SQLITE,
      SkillNames.SUPABASE,
      SkillNames.FIREBASE,
    ],
    extraBadges: ["REST APIs", "SQLAlchemy"],
  },
  {
    title: "Developer Tools",
    accent: "coral",
    items: [
      SkillNames.GIT,
      SkillNames.GITHUB,
      SkillNames.DOCKER,
      SkillNames.VERCEL,
    ],
    extraBadges: [],
  },
];

export type ExperienceCategory = "internships" | "research" | "academia";

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  category: ExperienceCategory;
  summary: string;
  description: string[];
  skills: SkillNames[];
  link?: string;
  active?: boolean;
  roles?: ExperienceRole[];
};

export type ExperienceRole = {
  title: string;
  startDate: string;
  endDate: string;
  summary: string;
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Sep '26",
    endDate: "Nov '26",
    title: "AI Engineering Intern",
    company: "SpazorLabs",
    category: "internships",
    summary: "Optimized AI services and inference latency on the Vidyapluz ERP platform.",
    description: [
      "Worked on Vidyapluz, SpazorLabs' in-house ERP platform, enhancing core AI capabilities across production workflows.",
      "Optimized AI-driven services to reduce inference latency and improve overall system performance.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.FASTAPI, SkillNames.DOCKER],
  },
  {
    id: 2,
    startDate: "2025",
    endDate: "Present",
    title: "Undergraduate Researcher",
    company: "UROP, SRMIST",
    category: "research",
    summary: "ML algorithm for detecting suspicious financial transactions.",
    description: [
      "Developing a machine learning algorithm to detect suspicious financial transactions and anomalous patterns.",
      "Evaluating model performance and methodology while working toward publication of a research paper.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.SCIKIT, SkillNames.PANDAS],
    active: true,
  },
  {
    id: 3,
    startDate: "Apr '26",
    endDate: "Sep '26",
    title: "AI/ML Engineering Intern",
    company: "EvoDoc",
    category: "internships",
    summary: "Med42-v2 (70B) + Llama 3.1 (8B) clinical RAG decision support system.",
    description: [
      "Architected a clinical decision support system combining Med42-v2 (70B) for medical reasoning and Llama 3.1 (8B) for fast retrieval.",
      "Built RAG workflows cross-referencing patient histories from Supabase and optimized quantized models for resource-constrained environments.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.FASTAPI, SkillNames.SUPABASE],
  },
  {
    id: 4,
    startDate: "2025",
    endDate: "Present",
    title: "Researcher",
    company: "Foresight Research Group",
    category: "research",
    summary: "LLM-assisted blast-induced slope failure prediction on Konkan Railway data.",
    description: [
      "Developing an LLM-assisted predictive model for blast-induced slope failure (BISF) using the Konkan Railway blast database.",
      "Analyzing railway slope excavation blasting parameters to build and validate robust predictive pipelines.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.PYTORCH, SkillNames.GITHUB],
    link: "https://docs.google.com/document/d/1bp10CvzlPTo2qqRAy3LxnHGbkFoWbn3S/edit?usp=sharing&ouid=117053328344124169063&rtpof=true&sd=true",
    active: true,
  },
  {
    id: 5,
    startDate: "Aug '25",
    endDate: "Present",
    title: "AI/ML Member → Lead",
    company: "SRM Insider",
    category: "academia",
    summary: "Progressed from member to lead through outstanding contribution and technical leadership.",
    description: [
      "Promoted to AI/ML Lead following excellent performance and consistent contribution as an AI/ML Member.",
      "Lead AI/ML initiatives and guide members in building end-to-end machine learning projects and solutions.",
      "Conduct technical sessions and mentor students across ML concepts, experimentation, and implementation.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.PYTORCH, SkillNames.GIT],
    active: true,
    roles: [
      {
        title: "AI/ML Member",
        startDate: "Aug '25",
        endDate: "Sep '26",
        summary: "Built AI/ML work and contributed to the club's technical domain.",
      },
      {
        title: "AI/ML Lead",
        startDate: "Sep '26",
        endDate: "Present",
        summary: "Promoted for outstanding contribution and technical leadership.",
      },
    ],
  },
  {
    id: 7,
    startDate: "2025",
    endDate: "Present",
    title: "AI/ML Member",
    company: "Team Envision",
    category: "academia",
    summary: "Applied AI/ML experimentation and research-driven builds.",
    description: [
      "Collaborate with peers on applied computer vision, machine learning prototypes, and technical documentation.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.OPENCV, SkillNames.GIT],
    active: true,
  },
  {
    id: 8,
    startDate: "2025",
    endDate: "2025",
    title: "Python Developer (Consultancy)",
    company: "Vistalane Dynamic Solutions",
    category: "internships",
    summary: "Python API service layer for UPI transactions and CRM data mapping.",
    description: [
      "Designed a Python API service layer to process JSON responses for CRM software integration.",
      "Handled structured data mapping and seamless UPI transaction management workflows.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.GIT],
  },
];

export const HERO_STATS = [
  { value: "95%+", label: "Medical doc accuracy" },
  { value: "<500ms", label: "CPU inference speed" },
  { value: "70B", label: "Clinical LLM pipeline" },
  { value: "7+", label: "Shipped AI & web systems" },
];

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  detail: string;
  score?: string;
  scorePercent?: number;
  active?: boolean;
};

export const EDUCATION: EducationItem[] = [
  {
    id: "srmist",
    institution: "SRMIST",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2025 – 2029",
    detail: "Kattankulathur Main Campus",
    active: true,
  },
  {
    id: "isc",
    institution: "St. Stephen's School, Dum Dum",
    degree: "Senior Secondary (Class XII) · ISC",
    period: "2025",
    detail: "Board Examination",
    score: "87%",
    scorePercent: 87,
  },
  {
    id: "icse",
    institution: "St. Stephen's School, Dum Dum",
    degree: "Secondary (Class X) · ICSE",
    period: "2021",
    detail: "Board Examination",
    score: "94.4%",
    scorePercent: 94.4,
  },
];
