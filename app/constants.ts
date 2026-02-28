import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { createContext } from "react";

export const sectionComponents = {
  about: About,
  projects: Projects,
  contact: Contact,
} as const;
export type NavItem = keyof typeof sectionComponents;
export const navItems = Object.keys(sectionComponents) as NavItem[];

export const SectionRefContext = createContext<React.RefObject<
  (HTMLElement | null)[]
> | null>(null);

export const IsMobileContext = createContext<boolean | null>(null);

export const projectList = [
  {
    title: "FullStack Url shortener",
    features: [
      "Secure user authentication (sign up, login, logout) using NextAuth",
      "Url shortening",
      "Paginated dashboard",
      "Click Tracking",
    ],
    tech: ["Next JS", "TypeScript", "Tailwind CSS", "Prisma- PostgresSQL"],
    url: "https://farida-url-shortener.netlify.app/",
    github: "https://github.com/phareedahadamu/url-shortener",
  },
  {
    title: "Text Translator & Summarizer",
    features: [
      "Language detection",
      "Text translation",
      "Text summarization in different output lengths and formats",
      "Theme toggle (light/dark)",
    ],
    tech: [
      "Next JS",
      "TypeScript",
      "Tailwind CSS",
      "Motion.dev",
      "Chromes AI API (Language Detector, Translator, Summarizer)",
    ],
    url: "https://texttranslatorsummarizer-faridaadamu.netlify.app/",
    github: "https://github.com/phareedahadamu/translator-summarizer",
  },
];

export const aboutContent = [
  {
    title: "User-Centric",
    description:
      "I build interfaces with the user's experience always at the core.",
  },
  {
    title: "Communication",
    description: "I love bridging the gap between design and development.",
  },
  {
    title: "Adaptability",
    description:
      "Every project teaches me something new, and I enjoy evolving with it.",
  },
  {
    title: "Ownership",
    description:
      "I take pride in seeing a project through from idea to final polish.",
  },
];

export const tools = [
  "Next JS",
  "React",
  "TypeScript",
  "HTML",
  "CSS",
  "Javascript",
  "Tailwind",
  "Motion.",
];

export const handleScroll = (
  section: string,
  sectionRefs: React.RefObject<(HTMLElement | null)[]> | null,
) => {
  if (!sectionRefs) return;

  const index = navItems.findIndex((val) => val === section);
  if (index >= 0) {
    sectionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  } else return;
};
