import { useState } from "react";
import { projects } from "./data.js";
import useReveal from "./useReveal.js";
import Navbar from "./components/Navbar.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import Footer from "./components/Footer.jsx";
import ChatAssistant from "./components/ChatAssistant.jsx";

const home = import.meta.env.BASE_URL;
const ALL = "All";
// Chips come from the projects themselves, so a new category adds its own chip.
const categories = [ALL, ...new Set(projects.map((project) => project.category).filter(Boolean))];
const countIn = (category) =>
  category === ALL ? projects.length : projects.filter((project) => project.category === category).length;

// The chosen chip lives in the address (?category=Website), so links to it can be shared.
function readCategory() {
  return new URLSearchParams(window.location.search).get("category") || ALL;
}

export default function ProjectsPage() {
  const [category, setCategory] = useState(readCategory);
  useReveal(category);

  const choose = (next) => {
    setCategory(next);
    const url = new URL(window.location.href);
    if (next === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  };

  const shown = category === ALL ? projects : projects.filter((project) => project.category === category);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar active="projects" home={home} />
      <main id="main" className="album">
        <header className="album__head">
          <a className="album__back" href={`${home}#projects`}>
            <span aria-hidden="true">←</span> Back to portfolio
          </a>
          <p className="eyebrow">Projects album</p>
          <h1>All projects</h1>
          <p className="section-heading__text">
            Everything I've built, from full stack systems to websites. Pick a category to narrow the list.
          </p>
        </header>

        <div className="album__filters" role="group" aria-label="Filter projects by category">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={category === name}
              onClick={() => choose(name)}
            >
              {name} <span className="chip__count">{countIn(name)}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" role="status">
          Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>

        {shown.length > 0 ? (
          <div className="projects__grid album__grid">
            {shown.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={(i % 3) * 80} />
            ))}
          </div>
        ) : (
          <div className="card album__empty">
            <p>No projects in this category yet.</p>
            <button type="button" className="btn btn--light btn--sm" onClick={() => choose(ALL)}>
              Show all projects
            </button>
          </div>
        )}
      </main>
      <Footer home={home} />
      {import.meta.env.VITE_CHAT_API_URL && <ChatAssistant />}
    </>
  );
}
