import { about } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";

function Credentials({ title, items }) {
  return (
    <>
      <h3>{title}</h3>
      <ul className="credentials">
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{[item.place, item.date].filter(Boolean).join(" · ")}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow="About me" title={about.heading} align="left" />

      <div className="about__grid">
        <div className="about__main">
          <p className="about__text" data-reveal>
            {about.text}
          </p>
          <div className="card about__card" data-reveal style={{ "--d": 60 }}>
            <Credentials title="Education" items={about.education} />
            <Credentials title="Certificates" items={about.certificates} />
          </div>
        </div>

        <figure className="card about__highlight" data-reveal style={{ "--d": 120 }}>
          <img src={about.photo} alt={about.photoAlt} width="960" height="1200" loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
