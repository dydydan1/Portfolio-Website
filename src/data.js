// All personal content lives here. Every value in [brackets] or marked
// PLACEHOLDER is meant to be replaced with your own details.

// The AI backend imports this file outside Vite, where import.meta.env does not exist.
const assetBase = import.meta.env?.BASE_URL ?? "/";

export const personal = {
  name: "Dy ann Razonado",
  shortName: "Dy ann", // used for the logo and the large footer wordmark
  role: "Full Stack Developer",
  pronouns: "he/him/his", // the AI assistant uses these; leave "" and it says "they"
  location: "Las Piñas City, Philippines", // used in the footer
  email: "dyann.razonado.5@gmail.com", // PLACEHOLDER
  portrait: `${assetBase}profile-dark.webp`, // transparent cutout, sits on the hero card
  portraitAlt: "Portrait of Dy ann Razonado, full stack developer",
  resumeUrl: `${assetBase}resume.pdf`,
  footerBlurb:
    "Building thoughtful and user-friendly web experiences, one project at a time",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  titleStart: "I'm Dy ann, a full stack developer.",
  titleMuted: "I built the system that runs a real gym.",
  intro:
    "I'm a fourth-year IT student building modern, user-focused web applications with React, Node.js, and MySQL.",
  stats: [
    {
      // counts the entries in projects below
      get value() {
        return projects.length;
      },
      suffix: "",
      label: "Projects completed",
    },
    {
      // counts the skills listed in skillGroups below
      get value() {
        return skillGroups.flatMap((group) => group.items).length;
      },
      suffix: "",
      label: "Technologies",
    },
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
  text: "I'm a fourth-year Information Technology student who enjoys building full stack applications and working with databases. I believe good development is about making things simple, useful, and easy to understand, not just making them work. I'm looking for an internship or entry-level role where I can grow with a team.",
  education: [
    {
      title: "BS in Information Technology",
      place: "STI College Las Piñas",
      date: "2023 – 2027 (expected)",
    },
  ],
  certificates: [
    { title: "Full-Stack Web Development Bootcamp (AI Integrated)", place: "Udemy", date: "2026" },
    { title: "Java Fundamentals", place: "", date: "2024" },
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
// The one project with `featured: true` gets the large card with its video and `points`.
// The home page shows the featured project plus those with `pinned: true`. Every project
// appears in the album at /projects/, and each `category` becomes a filter there.
export const projects = [
  {
    id: "gymhub",
    featured: true,
    title: "Gymhub",
    category: "Business system",
    description: "A gym management system with memberships, trainer schedules, and payments in one admin.",
    points: [
      {
        label: "The problem",
        text: "A gym has members, trainer bookings, lockers, and payments to keep track of every day.",
      },
      {
        label: "What I built",
        text: "A full stack app with REST APIs for accounts, memberships, bookings, and payments, plus login with role-based access.",
      },
      {
        label: "The result",
        text: "It started as my capstone and now runs a real gym under the name ASG Strength.",
      },
    ],
    stack: ["React", "Node.js", "Express", "MySQL", "Socket.IO"],
    // Extra facts for the AI assistant only. The site never shows them.
    assistantNotes: [
      "The team and my part: Gymhub was built by a team of three, me and 2 members. I mainly developed the architecture, the infrastructure, and the whole backend, plus deployment and testing. That covers API development, server-side logic, database integration using MySQL, and implementing system functionalities using Node.js and Express.js. I also contributed to the frontend using React and Tailwind CSS. My 2 members contributed to the UI development and testing. Their names are not listed.",
      "The hardest problem: the hardest part for me was improving the user experience (UX) and handling the deployment stage. I had to make sure the system was user-friendly while ensuring that the frontend and backend were properly connected and communicating with each other. Debugging integration issues during deployment was also challenging.",
      "Who uses it: Gymhub has three main user roles. Admin: manages gym operations, memberships, payments, trainers, and records. Trainer: monitors assigned members and their fitness progress. Member: manages memberships, books sessions, tracks attendance, and monitors body analysis.",
    ],
    image: `${assetBase}work/gymhub.jpg`,
    imageAlt: "ASG Strength homepage with the headline “Transform Your Body, Transform Your Life”.",
    githubUrl: "", // the repo is private, so the link would 404 for visitors
    liveUrl: "https://asgstrength.online/",
    demoUrl: `${assetBase}gymhub-demo.mp4`,
    demoPoster: `${assetBase}work/gymhub-demo-poster.jpg`,
  },
  {
    id: "ctrl-brew",
    pinned: true,
    title: "CTRL BREW",
    category: "Business system",
    description:
      "A simple ordering and rewards web app for a coffee shop. Customers order online and earn points, while the owner manages the menu, the order queue, and sales from one dashboard.",
    stack: ["JavaScript", "Node.js", "Express", "MySQL"],
    image: `${assetBase}work/ctrl-brew.jpg`,
    imageAlt: "CTRL BREW order page showing an order ready for pickup, with GCash and Maya payment buttons.",
    githubUrl: "https://github.com/dydydan1/CTRL_BREW",
    liveUrl: "", // no live site yet
  },
  {
    id: "crumbcoded",
    pinned: true,
    title: "CrumbCoded",
    category: "Web app",
    description:
      "Buyers attach a personal note to an order. The shop prints it as a QR code on the box, and whoever opens the cake scans it to read the message.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    image: `${assetBase}work/crumbcoded.jpg`,
    imageAlt: "CrumbCoded sign-in screen for its QR message studio.",
    githubUrl: "https://github.com/dydydan1/CakeSurprise",
    liveUrl: "https://crumbcoded.onrender.com/login",
  },
  {
    id: "kapitbisigph",
    title: "KapitBisigPH",
    category: "Community project",
    description:
      "A help board for neighborhoods in the Philippines. People post what they need, like food, rides, or a hand with errands, and neighbors reply with offers. Each community is invite-only and run by a coordinator, so help stays close to home.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
    image: `${assetBase}work/kapitbisigph.jpg`,
    imageAlt: "Kapit-Bisig PH home page with the headline “Neighbors helping neighbors, kapit-bisig.” and the four steps of how it works.",
    githubUrl: "https://github.com/dydydan1/KapitBisigPH",
    liveUrl: "", // live demo coming soon
  },
  {
    id: "tasksy",
    title: "Tasksy",
    category: "Web app",
    description:
      "A to-do list with accounts, so tasks survive a refresh. Create, edit, tick off, and clear them from one screen, with a database holding the list.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: `${assetBase}work/tasksy.jpg`,
    imageAlt: "Tasksy landing page with the headline “Keep your tasks organized and simple.”",
    githubUrl: "https://github.com/dydydan1/CRUD_REACT",
    liveUrl: "https://crud-react-vert-eight.vercel.app/",
  },
  {
    id: "tabina-spring-resort",
    title: "Tabina Spring Resort",
    category: "Website",
    description:
      "A personal project built for our family-owned resort, Tabina Spring Resort, to showcase its beautiful surroundings, facilities, cottages, and story through a modern and welcoming website.",
    stack: ["React", "TypeScript", "Vite"],
    image: `${assetBase}work/tabina.jpg`,
    imageAlt: "Tabina resort homepage with the headline “Escape to Nature. Refresh Your Soul.”",
    githubUrl: "https://github.com/dydydan1/Tabina_Beach_Resort",
    liveUrl: "", // no live site yet
  },
];

// The AI assistant's chat window (shown only when VITE_CHAT_API_URL is set).
export const assistant = {
  welcome:
    "Hi! I'm your AI portfolio assistant. Feel free to ask me about my projects, technical skills, and development experience.",
  suggestions: [
    "Tell me about yourself.",
    "Show me your featured projects.",
    "What technologies do you use?",
    "Explain your GymHub project.",
    "How can I contact you?",
  ],
};

// Set a url to "" to hide that link.
export const socials = [
  { label: "GitHub", url: "https://github.com/dydydan1" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/razonado-dy-ann-4a7011352/" },
  { label: "Instagram", url: "https://www.instagram.com/dyann.ginoo/" },
  { label: "Facebook", url: "https://www.facebook.com/dyann.razonado.5" },
];

export const contact = {
  // Web3Forms access key. It is public by design and only sends to the inbox it was made for.
  formAccessKey: "0aa88b89-4e92-461f-8cdc-3a5448080d62",
  heading: "Let's build something together",
  intro: "Have a project, role, or idea in mind? Share a few details and I'll get back to you.",
  card: {
    status: "Open to internships and new opportunities",
    text: "I'm always happy to connect, learn from others, and explore opportunities to grow as a developer. Let's build something meaningful together.",
    responseTime: "Within 24 hours",
  },
  projectTypes: ["Website", "Web application", "Job opportunity", "Collaboration", "Other"],
};
