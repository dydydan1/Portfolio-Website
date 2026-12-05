import { ArrowUpRight, TechIcon } from "./Icons.jsx";

// "#" marks a link you haven't filled in yet, so it doesn't jump to the top of the page.
const ignorePlaceholder = (event) => {
  if (event.currentTarget.getAttribute("href") === "#") event.preventDefault();
};

export default function ProjectCard({ project, delay = 0 }) {
  const { title, description, stack, image, imageAlt, githubUrl, liveUrl, demoUrl } = project;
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
        <div className="project__head">
          <h3>{title}</h3>
          <span className="project__arrow" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="project__desc">{description}</p>
        {stack.length > 0 && (
          <ul className="project__stack" aria-label="Technology stack">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        <div className="project__links">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer" onClick={ignorePlaceholder}>
              <TechIcon name="github" size={15} />
              GitHub
              <span className="sr-only">repository for {title}</span>
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noreferrer" onClick={ignorePlaceholder}>
              Live demo
              <span className="sr-only">of {title}</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer">
              Watch demo
              <span className="sr-only">of {title}</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
