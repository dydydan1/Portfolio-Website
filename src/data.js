// All personal content lives here. Every value in [brackets] or marked
// PLACEHOLDER is meant to be replaced with your own details.

const assetBase = import.meta.env.BASE_URL;

export const personal = {
  name: "[Your Name]",
  shortName: "[Name]", // used for the logo and the large footer wordmark
  role: "Full Stack Developer",
  location: "[Your City, Country]",
  email: "you@example.com", // PLACEHOLDER
  portrait: `${assetBase}profile-dark.png`, // transparent cutout, sits on the hero card
  portraitAlt: "Portrait of [Your Name]",
  footerBlurb:
    "[Short line about you, e.g. Building modern, functional, and user-focused web applications.]",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  titleStart: "Building digital experiences",
  titleMuted: "through code.",
  intro:
    "I'm a Full Stack Developer passionate about building modern, functional, and user-focused web applications.",
  // PLACEHOLDER values: replace "00" with your real numbers.
  stats: [
    { value: "00", suffix: "+", label: "Projects completed" },
    { value: "00", suffix: "+", label: "Technologies" },
    { value: "00", suffix: "yr", label: "Development experience" },
  ],
  availability: {
    label: "Availability",
    title: "[Open to opportunities]",
    text: "[Short note on what you're open to, e.g. internships or freelance work.]",
  },
};

export const about = {
  heading: "Code built around clarity and purpose",
  intro:
    "[Personal introduction placeholder. Two or three sentences on who you are and what you build.]",
  cards: [
    {
      title: "Background",
      text: "[Your developer journey: how you started, what you studied, what got you into building for the web.]",
    },
    {
      title: "Philosophy",
      text: "[How you approach development: e.g. clean structure, readable code, and interfaces that stay simple.]",
    },
    {
      title: "Interests",
      text: "[Technical interests: areas you enjoy or want to go deeper in.]",
    },
    {
      title: "Goals",
      text: "[Professional goals: the role, team, or kind of work you're aiming for next.]",
    },
  ],
  highlight: {
    text: "[A sentence about the value you bring to a team or project.]",
    status: "[Availability status]",
  },
};

// `icon` keys map to src/techIcons.js, plus "aws" and "chatgpt" glyphs in Icons.jsx.
export const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    title: "Database",
    items: [{ name: "MySQL", icon: "mysql" }],
  },
  {
    title: "Cloud and Development Tools",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    title: "AI Development Tools",
    items: [
      { name: "ChatGPT", icon: "chatgpt" },
      { name: "Claude", icon: "claude" },
    ],
  },
];

// Leave githubUrl or liveUrl as "" to hide that link, and stack as [] to hide the tags.
export const projects = [
  {
    id: "gymhub",
    title: "Gymhub",
    description:
      "Memberships, trainer schedules, and payments in one admin. Built as my capstone, and it now runs a real gym under the name ASG Strength.",
    stack: [], // TODO: add the technologies used
    image: `${assetBase}work/gymhub.jpg`,
    imageAlt: "ASG Strength homepage with the headline “Transform Your Body, Transform Your Life”.",
    githubUrl: "https://github.com/dydydan1/Gymhub",
    liveUrl: "https://asgstrength.online/",
  },
  {
    id: "crumbcoded",
    title: "CrumbCoded",
    description:
      "Buyers attach a personal note to an order. The shop prints it as a QR code on the box, and whoever opens the cake scans it to read the message.",
    stack: [], // TODO: add the technologies used
    image: `${assetBase}work/crumbcoded.jpg`,
    imageAlt: "CrumbCoded sign-in screen for its QR message studio.",
    githubUrl: "https://github.com/dydydan1/CakeSurprise",
    liveUrl: "https://crumbcoded.onrender.com/login",
  },
  {
    id: "tasksy",
    title: "Tasksy",
    description:
      "A to-do list with accounts, so tasks survive a refresh. Create, edit, tick off, and clear them from one screen, with a database holding the list.",
    stack: ["React"],
    image: `${assetBase}work/tasksy.jpg`,
    imageAlt: "Tasksy landing page with the headline “Keep your tasks organized and simple.”",
    githubUrl: "https://github.com/dydydan1/CRUD_REACT",
    liveUrl: "https://crud-react-vert-eight.vercel.app/",
  },
  {
    id: "tabina-beach-resort",
    title: "Tabina Beach Resort",
    description: "[Short description of the Tabina Beach Resort project.]",
    stack: [], // TODO: add the technologies used
    image: `${assetBase}placeholders/project-1.svg`, // TODO: add a screenshot to public/work/
    imageAlt: "Tabina Beach Resort preview placeholder",
    githubUrl: "https://github.com/dydydan1/Tabina_Beach_Resort",
    liveUrl: "", // no live site yet
  },
];

// PLACEHOLDER URLs. Set a url to "" to hide that link.
export const socials = [
  { label: "GitHub", url: "https://github.com/your-username" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
  { label: "X", url: "https://x.com/your-handle" },
];

export const contact = {
  heading: "Let's build something together",
  intro: "Have a project, role, or idea in mind? Share a few details and I'll get back to you.",
  card: {
    status: "[Available for new projects]",
    text: "[Short invitation message, e.g. I'm open to internships, freelance work, and collaborations.]",
    responseTime: "[Within 24 hours]",
  },
  projectTypes: ["Website", "Web application", "Job opportunity", "Collaboration", "Other"],
};
