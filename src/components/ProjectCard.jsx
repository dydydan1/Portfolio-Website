import { ArrowUpRight } from "./Icons.jsx";
import ProjectLinks, { ignorePlaceholder } from "./ProjectLinks.jsx";

export default function ProjectCard({ project, delay = 0 }) {
  const { title, category, description, stack, image, imageAlt, githubUrl, liveUrl } = project;
  const mainUrl = liveUrl || githubUrl;

  return (
    <article className="card project" data-reveal style={{ "--d": delay }}>
      <a
        className="project__media"
        href={mainUrl || undefined}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        onClick={ignorePlaceholder}
      >
        <img src={image} alt={imageAlt} width="1200" height="900" loading="lazy" decoding="async" />
      </a>

      <div className="project__body">
        {category && <p className="project__category">{category}</p>}
        <div className="project__head">
          <h3>{title}</h3>
          {mainUrl && (
            <span className="project__arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          )}
        </div>
        <p className="project__desc">{description}</p>
        {stack.length > 0 && (
          <ul className="project__stack" aria-label="Technology stack">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
