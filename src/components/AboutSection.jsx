import { about } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";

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

        <figure className="card about__highlight" data-reveal style={{ "--d": 120 }}>
          <img src={about.photo} alt={about.photoAlt} width="960" height="1200" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
