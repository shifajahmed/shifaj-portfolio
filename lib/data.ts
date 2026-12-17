import type { IconType } from "react-icons";
import { SiCss3, SiExpress, SiFigma, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiNetlify, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiTailwindcss, SiTypescript, SiVercel } from "react-icons/si";

export const profile = {
  name: "Shifaj Ahmed Rahim",
  email: "mdrahimkhan1100@gmail.com",
  location: "Sylhet, Bangladesh",
  years: "1.5+",
  roles: ["Full-Stack Developer", "Frontend Developer", "Next.js & React Developer", "Node.js API Builder"],
  bio: "I build fast, accessible and polished web applications, from the interface your users love to the API and database that power it.",
  github: "https://github.com/shifajahmed",
  linkedin: "https://www.linkedin.com/in/shifaj/", 
  facebook: "https://www.facebook.com/md.shifaj.ahmed", 
  resume: "/cv.pdf", 
};

export type Project = { title: string; type: string; goal: string; built: string; stack: string[]; live: string; code: string; image?: string };
export const projects: Project[] = [
  {
    title: "FitLog", type: "Next.js workout planner", image: "/shots/fitlog.png",
    goal: "Help lifters browse exercises and plan a focused daily workout.",
    built: "12 strength exercises with step-by-step form guides, a daily plan capped at 5 lifts, favorites, sorting by time, calories and rating, and progress saved in the browser.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Context"],
    live: "https://fitlog-workout-tracker-self.vercel.app/", code: "https://github.com/shifajahmed/fitlog-workout-tracker",
  },
  {
    title: "Dev Stack", type: "Responsive website", image: "/shots/dev.png",
    goal: "Present a developer-focused product clearly on every screen size.",
    built: "A clean, responsive website with clear navigation and sections, deployed on Netlify.",
    stack: ["React", "JavaScript", "Responsive UI"],
    live: "https://devstack-builder-website.netlify.app/", code: "https://github.com/shifajahmed/Dev-Stack-Website",
  },
  {
    title: "Emergency Hotline", type: "Interactive web app", image: "/shots/emergency.png",
    goal: "Put emergency service numbers one tap away when every second counts.",
    built: "A hotline directory where people find the right emergency number fast and call or copy it in one action.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://shifajahmed.github.io/Emergency-Hotline-Project/", code: "https://github.com/shifajahmed/Emergency-Hotline-Project",
  },
]; 
export type Skill = { name: string; Icon: IconType; color?: string };
export const skills: { group: string; items: Skill[] }[] = [
  { group: "Frontend", items: [
    { name: "HTML5", Icon: SiHtml5, color: "#e34f26" }, { name: "CSS3", Icon: SiCss3, color: "#1572b6" },
    { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" }, { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
    { name: "React", Icon: SiReact, color: "#61dafb" }, { name: "Next.js", Icon: SiNextdotjs },
    { name: "Tailwind", Icon: SiTailwindcss, color: "#38bdf8" } ] },
  { group: "Backend", items: [{ name: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" }, { name: "Express", Icon: SiExpress }] },
  { group: "Database", items: [{ name: "MongoDB", Icon: SiMongodb, color: "#47a248" }, { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" }] },
  { group: "Tools", items: [
    { name: "Git", Icon: SiGit, color: "#f05032" }, { name: "GitHub", Icon: SiGithub }, { name: "Vercel", Icon: SiVercel },
    { name: "Netlify", Icon: SiNetlify, color: "#00c7b7" }, { name: "Figma", Icon: SiFigma, color: "#f24e1e" } ] },
];

export const experience = [
  { role: "Full-Stack Developer", org: "Freelance", when: "1.5+ years", text: "Built responsive websites, landing pages and full-stack apps with Next.js, React, Node.js and MongoDB for small businesses and brands." },
  { role: "Interactive learning resources", org: "Personal projects", when: "Ongoing", text: "Created tutorials with live code playgrounds covering JavaScript, the DOM and React." },
];

export const sections = [["home", "Home"], ["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["contact", "Contact"]] as const;
