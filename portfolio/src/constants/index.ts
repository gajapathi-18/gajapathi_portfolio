import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TProject,
} from "../types";

import {
  backend,
  javascript,
  html,
  css,
  reactjs,
  mongodb,
  git,
  carrent,
  jobit,
  tripguide,
  java,
  python,
  spring,
  vscode,
  sql,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full-Stack Developer",
    icon: backend,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Frontend Developer",
    icon: reactjs,
  },
  {
    title: "AI / ML Developer",
    icon: mongodb,
  },
];

const technologies: TTechnology[] = [
  {
    name: "VS Code",
    icon: vscode,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Spring Boot",
    icon: spring,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences: TExperience[] = [
  {
    title: "Full Stack Developer Intern",
    companyName: "Mist Solutions Institute",
    icon: backend,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Built responsive front-end interfaces using HTML, CSS, and JavaScript.",
      "Designed and implemented REST APIs with Spring Boot using clean, modular practices.",
      "Integrated frontend and backend systems end-to-end.",
      "Assisted with debugging applications and supported deployment tasks.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "Oral Cancer Screening AI",
    description:
      "An end-to-end AI screening platform for medical image upload, processing, prediction, and result tracking. Uses an EfficientNet-B0 model trained on 3000+ images and Grad-CAM for visual explainability.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "pytorch",
        color: "green-text-gradient",
      },
      {
        name: "flask",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/gajapathi-18-github",
  },
  {
    name: "CampusFix",
    description:
      "A smart campus complaint and maintenance system with role-based workflows, priority handling, automatic department routing, and time-based escalation for unresolved issues.",
    tags: [
      {
        name: "springboot",
        color: "blue-text-gradient",
      },
      {
        name: "mysql",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/gajapathi-18-github",
  },
  {
    name: "CarbonBin",
    description:
      "A hackathon sustainability concept that proposes carbon-footprint tracking and reward-based incentives to encourage lower-emission habits.",
    tags: [
      {
        name: "msme-hackathon",
        color: "blue-text-gradient",
      },
      {
        name: "sustainability",
        color: "green-text-gradient",
      },
      {
        name: "innovation",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/gajapathi-18-github",
  },
];

export { services, technologies, experiences, projects };
