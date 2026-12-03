import { about } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import { ArrowUpRight } from "./Icons.jsx";

export default function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="About me"
        title={about.heading}
        text={about.intro}
        align="split"
      />

      <div className="about__grid">
        {about.cards.map((card, i) => (
          <article className="card about__card" key={card.title} data-reveal style={{ "--d": i * 60 }}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}

        <article className="card card--dark about__highlight" data-reveal style={{ "--d": 120 }}>
          <p>{about.highlight.text}</p>
          <a className="about__status" href="#contact">
            <span className="status-dot" aria-hidden="true" />
            {about.highlight.status}
            <ArrowUpRight size={14} />
          </a>
        </article>
      </div>
    </section>
  );
}
