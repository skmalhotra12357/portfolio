/* ------------------------------------------------------------------
   ALL PORTFOLIO CONTENT LIVES IN THIS ONE FILE.
   Edit the values below and the whole site updates.
   Anything written in [square brackets] is a placeholder to replace.
   To remove an item, delete its { ... } block.
   To hide a whole section, set its entry in `sections` to false.
------------------------------------------------------------------- */

export const sections = {
  about: true,
  skills: true,
  projects: true,
  experience: true,
  education: true,
  achievements: true,
  contact: true,
};

export const profile = {
  name: "Sid Malhotra",
  initials: "SM",

  // Roles typed out one by one in the hero. Edit freely.
  roles: [
    "[Your Main Role, e.g. Full-Stack Developer]",
    "React & Node.js Developer",
    "Python & FastAPI Developer",
    "AI / ML & Data Science Enthusiast",
  ],

  tagline:
    "[Write one or two lines about what you build and what you care about. Keep it short and specific.]",

  // Small green badge in the hero. Set to "" to hide it.
  availability: "[Open to internships / full-time roles]",

  location: "[City, Country]",
  email: "your.email@example.com",
  phone: "[+91 00000 00000]", // set to "" to hide

  // Put your photo in /public (e.g. /public/profile.jpg) and set photo: "/profile.jpg".
  // While this is empty, your initials are shown instead.
  photo: "",

  // Put your resume in /public as resume.pdf, or change this path.
  resumeUrl: "/resume.pdf",
};

export const socials = [
  { label: "GitHub", icon: "github", url: "https://github.com/your-username" },
  { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/your-username" },
  { label: "Email", icon: "mail", url: "mailto:your.email@example.com" },
  // { label: "Twitter / X", icon: "twitter", url: "https://x.com/your-username" },
  // { label: "LeetCode", icon: "code", url: "https://leetcode.com/your-username" },
];

export const about = {
  paragraphs: [
    "[Paragraph 1: Who you are. Your degree or current role, your college or company, and what kind of work you enjoy.]",
    "[Paragraph 2: What you have built or worked on. Mention the kind of problems you like solving with React, Node.js, Python, FastAPI and AI/ML.]",
    "[Paragraph 3: What you are looking for next, and anything personal you want to add.]",
  ],

  // Quick numbers. Replace both the value and the label.
  stats: [
    { value: "[00]+", label: "Projects Built" },
    { value: "[00]+", label: "Technologies" },
    { value: "[00]", label: "[Internships / Years of Experience]" },
    { value: "[00]+", label: "[Certifications / Hackathons]" },
  ],

  // Short highlight cards beside the bio.
  highlights: [
    {
      icon: "code",
      title: "Full-Stack Development",
      text: "[One line about your web development work with React, Node.js and FastAPI.]",
    },
    {
      icon: "cpu",
      title: "AI & Machine Learning",
      text: "[One line about your AI/ML work: models, domains or tools you use.]",
    },
    {
      icon: "chart",
      title: "Data Science",
      text: "[One line about your data analysis / visualisation work.]",
    },
  ],
};

/* Icons available for skills: react, node, python, fastapi, tailwind,
   bootstrap, cpp, ai, data, code, tool, database, git.
   Add more in src/components/icons.js. */
export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React JS", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "[Add skill]", icon: "code" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", icon: "node" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "[Database]", icon: "database" },
      { name: "[Add skill]", icon: "code" },
    ],
  },
  {
    title: "AI & Data",
    skills: [
      { name: "AI / ML", icon: "ai" },
      { name: "Data Science", icon: "data" },
      { name: "[ML Library]", icon: "ai" },
      { name: "[Add skill]", icon: "code" },
    ],
  },
  {
    title: "Languages & Tools",
    skills: [
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cpp" },
      { name: "[Git / GitHub]", icon: "git" },
      { name: "[Add tool]", icon: "tool" },
    ],
  },
];

// Names shown in the scrolling strip under the hero.
export const marquee = [
  "React JS",
  "Node JS",
  "Python",
  "AI / ML",
  "Data Science",
  "FastAPI",
  "Tailwind CSS",
  "Bootstrap",
  "C++",
];

/* `category` drives the filter buttons. Use any names you like;
   the buttons are generated from whatever categories appear here.
   Put screenshots in /public/projects/ and set image: "/projects/name.png".
   Leave image, live or github empty ("") to hide them. */
export const projects = [
  {
    title: "[Project One Title]",
    category: "Web",
    description:
      "[Two lines: what the project does, who it is for, and the main result or feature you are proud of.]",
    tags: ["React JS", "Node JS", "Tailwind CSS"],
    image: "",
    live: "https://your-live-link.com",
    github: "https://github.com/your-username/project-one",
    featured: true,
  },
  {
    title: "[Project Two Title]",
    category: "AI / ML",
    description:
      "[Two lines: the problem, the model or approach you used, and the outcome or accuracy if you measured it.]",
    tags: ["Python", "FastAPI", "[ML Library]"],
    image: "",
    live: "",
    github: "https://github.com/your-username/project-two",
    featured: true,
  },
  {
    title: "[Project Three Title]",
    category: "Data Science",
    description:
      "[Two lines: the dataset, the analysis you did, and the key insight or dashboard you produced.]",
    tags: ["Python", "[Pandas]", "[Visualisation Tool]"],
    image: "",
    live: "",
    github: "https://github.com/your-username/project-three",
    featured: false,
  },
  {
    title: "[Project Four Title]",
    category: "Web",
    description:
      "[Two lines about this project. Add or delete project blocks as needed.]",
    tags: ["React JS", "Bootstrap", "[API]"],
    image: "",
    live: "https://your-live-link.com",
    github: "",
    featured: false,
  },
];

export const experience = [
  {
    role: "[Job Title / Intern Role]",
    org: "[Company Name]",
    period: "[Mon YYYY] - [Mon YYYY]",
    location: "[City / Remote]",
    points: [
      "[What you built or owned, with the tech you used.]",
      "[A result or impact, with a number if you have one.]",
      "[Anything about teamwork, process or scale.]",
    ],
  },
  {
    role: "[Job Title / Intern Role]",
    org: "[Company Name]",
    period: "[Mon YYYY] - [Mon YYYY]",
    location: "[City / Remote]",
    points: [
      "[What you built or owned, with the tech you used.]",
      "[A result or impact, with a number if you have one.]",
    ],
  },
];

export const education = [
  {
    role: "[Degree, e.g. B.Tech in Computer Science]",
    org: "[College / University Name]",
    period: "[YYYY] - [YYYY]",
    location: "[City]",
    points: [
      "[CGPA / Percentage]",
      "[Relevant subjects: Data Structures, DBMS, Operating Systems, Machine Learning, ...]",
    ],
  },
  {
    role: "[Class XII / Senior Secondary]",
    org: "[School Name]",
    period: "[YYYY]",
    location: "[City]",
    points: ["[Board and percentage]"],
  },
];

export const achievements = [
  {
    title: "[Certification Name]",
    issuer: "[Issuing Organisation]",
    date: "[Mon YYYY]",
    url: "",
  },
  {
    title: "[Hackathon / Competition]",
    issuer: "[Position or result, organiser]",
    date: "[Mon YYYY]",
    url: "",
  },
  {
    title: "[Research Paper / Publication]",
    issuer: "[Conference or journal]",
    date: "[Mon YYYY]",
    url: "",
  },
];

export const contact = {
  heading: "Let's build something together",
  text: "[A short line inviting people to reach out, e.g. for internships, freelance work or collaboration.]",
};
