/* ------------------------------------------------------------------ */
/*  Portfolio content — Joshua Kissi.                                  */
/*  Projects link to real GitHub repos (github.com/Bruh-Quophi21).     */
/* ------------------------------------------------------------------ */

const GH = "https://github.com/Bruh-Quophi21";

export const profile = {
  name: "Joshua Kissi",
  headline:
    "Software Developer · Python (Django · Flask · FastAPI) · React & Next.js",
  location: "Kumasi, Ghana",
  availability: "Open to work",
  initials: "JK",
  email: "jkissi2@st.knust.edu.gh",
  pronouns: "he/him",
  githubUser: "Bruh-Quophi21",
  repoCount: "17 repositories",
  summary:
    "Final-year Computer Science student at KNUST and a software developer focused on full-stack web development and applied machine learning. I build with Python on the backend (Django, Flask, FastAPI) and React/Next.js on the front end.",
  links: {
    github: GH,
    resume: "#",
  },
};

export const about =
  "I'm a final-year Computer Science student at KNUST who enjoys turning ideas into working software. I work across the stack — designing REST APIs with Django, Flask, and FastAPI, and building interfaces with React, Next.js, and Tailwind. Recently I've been combining web development with machine learning, including a final-year project on adaptive traffic-signal control using YOLOv8. I like clean, readable code and shipping projects end to end.";

export type Project = {
  name: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  link?: string;
};

export const featured: Project[] = [
  {
    name: "Smart Adaptive Traffic",
    role: "Final-Year Project",
    period: "2025 — 2026",
    description:
      "YOLOv8-based vehicle detection with density-driven adaptive signal timing and emergency-vehicle priority. Optimizes intersection flow in real time.",
    tags: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
    link: `${GH}/smart-adaptive-traffic`,
  },
  {
    name: "Campus Lost & Found",
    role: "Solo Developer",
    period: "2025",
    description:
      "A Flask web app for reporting and matching lost and found items across campus — with search, image uploads, and match suggestions.",
    tags: ["Python", "Flask", "SQLite", "Jinja"],
    link: `${GH}/campus-lost-and-found`,
  },
  {
    name: "Wellspring NGO",
    role: "Developer",
    period: "2026",
    description:
      "A polished marketing site for a nonprofit, with interactive donation and contact forms, built on the Next.js App Router and deployed to Vercel.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: `${GH}/wellspring-ngo`,
  },
  {
    name: "Apollo API",
    role: "Backend Developer",
    period: "2025",
    description:
      "A backend service exploring clean API design and data modeling in Python — built as a focused mini-project to sharpen backend fundamentals.",
    tags: ["Python", "FastAPI", "REST"],
    link: `${GH}/apollo`,
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  logo: string; // initials used for the logo block
};

export const experience: Job[] = [
  {
    company: "Personal & Academic Projects",
    role: "Full-Stack Developer",
    period: "2023 — Present",
    location: "Kumasi, Ghana",
    logo: "PP",
    bullets: [
      "Built and shipped full-stack web apps with Django, Flask, and FastAPI on the backend.",
      "Developed front ends with React, Next.js, and Tailwind CSS, deploying to Vercel.",
      "Designed REST APIs, data models, and auth flows across several projects.",
    ],
  },
  {
    company: "KNUST — Computer Science",
    role: "Final-Year Research Project",
    period: "2025 — 2026",
    location: "Kumasi, Ghana",
    logo: "K",
    bullets: [
      "Built a Smart Adaptive Traffic Signal Control System using YOLOv8 vehicle detection.",
      "Implemented density-driven adaptive timing and emergency-vehicle priority logic.",
    ],
  },
  {
    company: "Open Source & Self-Learning",
    role: "Developer",
    period: "2022 — Present",
    location: "Remote",
    logo: "OS",
    bullets: [
      "Rebuilt real-world apps (chat, ride-hailing) to practice modern React and TypeScript.",
    ],
  },
];

export type School = {
  school: string;
  degree: string;
  period: string;
  logo: string;
};

export const education: School[] = [
  {
    school: "Kwame Nkrumah University of Science and Technology (KNUST)",
    degree: "BSc, Computer Science",
    period: "2022 — 2026 (Final year)",
    logo: "K",
  },
];

export const skills: string[] = [
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "HTML & CSS",
  "REST APIs",
  "SQL",
  "Git & GitHub",
  "Machine Learning (YOLOv8 / OpenCV)",
];

export const sidebarLanguages = [
  { label: "English", level: "Fluent" },
];
