import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiFastapi,
  SiTailwindcss,
  SiBootstrap,
  SiCplusplus,
  SiGit,
} from "react-icons/si";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiTwitter,
  FiCode,
  FiCpu,
  FiBarChart2,
  FiTool,
  FiDatabase,
} from "react-icons/fi";

/* Map of icon keys used in src/data/portfolio.js.
   To add a new one: import it above and add a key here. */
export const icons = {
  // tech
  react: SiReact,
  node: SiNodedotjs,
  python: SiPython,
  fastapi: SiFastapi,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  cpp: SiCplusplus,
  git: SiGit,
  ai: FiCpu,
  cpu: FiCpu,
  data: FiBarChart2,
  chart: FiBarChart2,
  database: FiDatabase,
  code: FiCode,
  tool: FiTool,
  // socials
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
  twitter: FiTwitter,
};

export function getIcon(key) {
  return icons[key] || FiCode;
}
