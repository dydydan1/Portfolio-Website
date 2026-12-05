import { hero, personal, skillGroups } from "../data.js";
import { ArrowUpRight, TechIcon } from "./Icons.jsx";

const allSkills = skillGroups.flatMap((group) => group.items);

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero__card">
        <div className="hero__copy">
          <h1 className="hero__title" data-reveal>
            {hero.titleStart} <span>{hero.titleMuted}</span>
          </h1>
          <p className="hero__intro" data-reveal style={{ "--d": 80 }}>
            {hero.intro}
          </p>

          <div className="hero__actions" data-reveal style={{ "--d": 160 }}>
            <a className="btn btn--dark" href="#projects">
              View Projects
            </a>
            <a className="btn btn--light" href="#contact">
              Get in Touch
            </a>
            <a className="btn btn--light" href={personal.resumeUrl} download="Razonado_CV.pdf">
              Download CV
              <ArrowUpRight size={16} />
            </a>
          </div>

          <dl className="stats" data-reveal style={{ "--d": 240 }}>
            {hero.stats.map((stat) => (
              <div className="stats__item" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero__figure" data-reveal style={{ "--d": 120 }}>
          <img
            src={personal.portrait}
            alt={personal.portraitAlt}
            width="886"
            height="811"
            fetchPriority="high"
          />
          <a className="availability" href="#contact">
            <span className="availability__body">
              <span className="availability__label">
                <span className="status-dot" aria-hidden="true" />
                {hero.availability.label}
              </span>
              <strong>{hero.availability.title}</strong>
              <span className="availability__text">{hero.availability.text}</span>
            </span>
            <span className="availability__arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </figure>
      </div>

      <div className="marquee" aria-label="Technologies I use">
        <ul className="marquee__track">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <li key={`${skill.name}-${i}`} aria-hidden={i >= allSkills.length || undefined}>
              <TechIcon name={skill.icon} size={22} />
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
