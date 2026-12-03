import { projects } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function ProjectsSection() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="Selected work"
        title="Projects built with purpose"
        text="A collection of web applications I've designed and developed, from interface to database."
      />

      <div className="projects__grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} delay={(i % 2) * 80} />
        ))}
      </div>
    </section>
  );
}
