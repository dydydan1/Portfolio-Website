import { ArrowUpRight, TechIcon } from "./Icons.jsx";

// "#" marks a link you haven't filled in yet, so it doesn't jump to the top of the page.
export const ignorePlaceholder = (event) => {
  if (event.currentTarget.getAttribute("href") === "#") event.preventDefault();
};

export default function ProjectLinks({ project }) {
  const { title, githubUrl, liveUrl, demoUrl } = project;
  if (!githubUrl && !liveUrl && !demoUrl) return null;

  return (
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
  );
}
