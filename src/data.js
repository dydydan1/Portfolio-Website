// All personal content lives here. Every value in [brackets] or marked
// PLACEHOLDER is meant to be replaced with your own details.

const assetBase = import.meta.env.BASE_URL;

export const personal = {
  name: "[Your Name]",
  shortName: "[Name]", // used for the logo and the large footer wordmark
  role: "Full Stack Developer",
  location: "[Your City, Country]",
  email: "you@example.com", // PLACEHOLDER
  portrait: `${assetBase}placeholders/portrait.svg`, // replace with your photo, e.g. `${assetBase}profile.jpg`
  portraitAlt: "Portrait placeholder",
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

// PLACEHOLDER projects. Replace title, description, stack, image and URLs.
// Leave githubUrl or liveUrl as "" to hide that link.
export const projects = [
  {
    id: "project-one",
    title: "[Project One]",
    description: "[Short description of what the project does and who it's for.]",
    stack: ["React", "Node.js", "MySQL"],
    image: `${assetBase}placeholders/project-1.svg`,
    imageAlt: "Project One preview placeholder",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "project-two",
    title: "[Project Two]",
    description: "[Short description of what the project does and who it's for.]",
    stack: ["JavaScript", "Express", "Bootstrap"],
    image: `${assetBase}placeholders/project-2.svg`,
    imageAlt: "Project Two preview placeholder",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "project-three",
    title: "[Project Three]",
    description: "[Short description of what the project does and who it's for.]",
    stack: ["React", "Tailwind CSS", "AWS"],
    image: `${assetBase}placeholders/project-3.svg`,
    imageAlt: "Project Three preview placeholder",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "project-four",
    title: "[Project Four]",
    description: "[Short description of what the project does and who it's for.]",
    stack: ["Java", "MySQL"],
    image: `${assetBase}placeholders/project-4.svg`,
    imageAlt: "Project Four preview placeholder",
    githubUrl: "#",
    liveUrl: "#",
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
