import ProjectLinks from "./ProjectLinks.jsx";

export default function FeaturedProject({ project }) {
  const { title, description, points, stack, demoUrl, demoPoster } = project;

  return (
    <article className="card project featured" data-reveal>
      {/* preload="none": the video is 10 MB, so only fetch it when someone presses play. */}
      <video
        className="featured__video"
        src={demoUrl}
        poster={demoPoster}
        controls
        playsInline
        preload="none"
        width="1280"
        height="720"
        aria-label={`Demo video of ${title}`}
      />

      <div className="featured__body">
        <h3>{title}</h3>
        <p className="project__desc">{description}</p>
        <dl className="featured__points">
          {points.map((point) => (
            <div key={point.label}>
              <dt>{point.label}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
        <ul className="project__stack" aria-label="Technology stack">
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
