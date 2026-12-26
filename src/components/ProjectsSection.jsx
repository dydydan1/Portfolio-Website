import { projects } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import FeaturedProject from "./FeaturedProject.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { ArrowUpRight } from "./Icons.jsx";

const featured = projects.find((project) => project.featured);
// Only pinned projects show here; every project is in the album at /projects/.
const pinned = projects.filter((project) => project.pinned && project !== featured);

export default function ProjectsSection() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="Selected work"
        title="Projects built with purpose"
        text="A collection of web applications I've designed and developed, from interface to database."
      />

      {featured && <FeaturedProject project={featured} />}

      <div className="projects__grid">
        {pinned.map((project, i) => (
          <ProjectCard key={project.id} project={project} delay={(i % 2) * 80} />
        ))}
      </div>

      <div className="projects__more" data-reveal>
        <a className="btn btn--light" href={`${import.meta.env.BASE_URL}projects/`}>
          View all {projects.length} projects
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
