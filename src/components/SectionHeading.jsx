export default function SectionHeading({ eyebrow, title, text, align = "center", id }) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      <div>
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} data-reveal style={{ "--d": 60 }}>
          {title}
        </h2>
      </div>
      {text && (
        <p className="section-heading__text" data-reveal style={{ "--d": 120 }}>
          {text}
        </p>
      )}
    </header>
  );
}
