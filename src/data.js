// All personal content lives here. Every value in [brackets] or marked
// PLACEHOLDER is meant to be replaced with your own details.

const assetBase = import.meta.env.BASE_URL;

export const personal = {
  name: "Dy ann Razonado",
  shortName: "Dy ann", // used for the logo and the large footer wordmark
  role: "Full Stack Developer",
  location: "Las Piñas City, Philippines", // used in the footer
  email: "dyann.razonado.5@gmail.com", // PLACEHOLDER
  portrait: `${assetBase}profile-dark.png`, // transparent cutout, sits on the hero card
  portraitAlt: "Portrait of Dy ann",
  resumeUrl: `${assetBase}resume.pdf`,
  footerBlurb:
    "Building thoughtful and user-friendly web experiences, one project at a time",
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
  stats: [
    { value: "4", suffix: "", label: "Projects completed" },
    { value: "26", suffix: "", label: "Technologies" }, // total items in skillGroups below; update when that list changes
    { value: "1", suffix: "yr", label: "Development experience" },
  ],
  availability: {
    label: "Availability",
    title: "Open to opportunities",
    text: "I'm an aspiring Full Stack Developer who enjoys building modern web applications, exploring new technologies, and turning ideas into practical digital solutions.",
  },
};

export const about = {
  heading: "Code built around clarity and purpose",
  cards: [
    {
      title: "Background",
      text: "I'm currently studying Information Technology and exploring my path as a Full Stack Developer. I started with the basics of programming and gradually became more interested in how websites and applications work behind the scenes. Along the way, I've enjoyed building projects, trying new technologies, and learning through hands-on experience. I'm still growing as a developer, and I enjoy every opportunity to learn something new.",
    },
    {
      title: "Philosophy",
      text: "I believe that good development is not just about making things work, but also about making them simple, useful, and easy to understand. I enjoy writing clean code, exploring better ways to solve problems, and creating interfaces that feel natural to use. For me, there's always something new to learn and room to improve.",
    },
    {
      title: "Interests",
      text: "I enjoy exploring different areas of web development, especially building full stack applications and working with databases. I'm also interested in cloud technologies, software architecture, and AI-powered tools. I like experimenting with new technologies and finding ways to make development more efficient and enjoyable.",
    },
    {
      title: "Goals",
      text: "I'm looking forward to growing as a developer, gaining real-world experience, and working with people who share the same passion for technology. I want to continue improving my skills, take on new challenges, and build applications that can make everyday tasks a little easier for others.",
    },
  ],
  photo: `${assetBase}about-photo.jpg`,
  photoAlt: "Me at my senior high school graduation, holding my Academic Excellence Award with honors",
};

// `icon` keys map to src/techIcons.js, plus "aws" and "codex" glyphs in Icons.jsx.
export const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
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
      { name: "Python", icon: "python" },
      { name: "C#", icon: "csharp" },
      { name: "C++", icon: "cpp" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
    ],
  },
  {
    title: "Cloud and Development Tools",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "Vercel", icon: "vercel" },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    title: "AI Development Tools",
    items: [
      { name: "Codex", icon: "codex" },
      { name: "Claude", icon: "claude" },
      { name: "Ollama", icon: "ollama" },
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
    stack: ["React", "Node.js", "Express", "MySQL", "Socket.IO"],
    image: `${assetBase}work/gymhub.jpg`,
    imageAlt: "ASG Strength homepage with the headline “Transform Your Body, Transform Your Life”.",
    githubUrl: "https://github.com/dydydan1/Gymhub",
    liveUrl: "https://asgstrength.online/",
    demoUrl: `${assetBase}gymhub-demo.mp4`,
  },
  {
    id: "crumbcoded",
    title: "CrumbCoded",
    description:
      "Buyers attach a personal note to an order. The shop prints it as a QR code on the box, and whoever opens the cake scans it to read the message.",
    stack: ["React", "Node.js", "Express", "MySQL"],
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
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: `${assetBase}work/tasksy.jpg`,
    imageAlt: "Tasksy landing page with the headline “Keep your tasks organized and simple.”",
    githubUrl: "https://github.com/dydydan1/CRUD_REACT",
    liveUrl: "https://crud-react-vert-eight.vercel.app/",
  },
  {
    id: "tabina-beach-resort",
    title: "Tabina Beach Resort",
    description:
      "A personal project built for our family-owned resort, Tabina Spring Resort, to showcase its beautiful surroundings, facilities, cottages, and story through a modern and welcoming website.",
    stack: ["React", "Node.js", "Express"],
    image: `${assetBase}work/tabina.jpg`,
    imageAlt: "Tabina resort homepage with the headline “Escape to Nature. Refresh Your Soul.”",
    githubUrl: "https://github.com/dydydan1/Tabina_Beach_Resort",
    liveUrl: "", // no live site yet
  },
];

// Set a url to "" to hide that link.
export const socials = [
  { label: "GitHub", url: "https://github.com/dydydan1" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/razonado-dy-ann-4a7011352/" },
  { label: "Instagram", url: "https://www.instagram.com/dyann.ginoo/" },
  { label: "Facebook", url: "https://www.facebook.com/dyann.razonado.5" },
];

export const contact = {
  heading: "Let's build something together",
  intro: "Have a project, role, or idea in mind? Share a few details and I'll get back to you.",
  card: {
    status: "Open to internships and new opportunities",
    text: "I'm always happy to connect, learn from others, and explore opportunities to grow as a developer. Let's build something meaningful together.",
    responseTime: "Within 24 hours",
  },
  projectTypes: ["Website", "Web application", "Job opportunity", "Collaboration", "Other"],
};
