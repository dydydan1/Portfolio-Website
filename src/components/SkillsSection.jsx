import { skillGroups } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import { TechIcon } from "./Icons.jsx";

export default function SkillsSection() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Skills"
        title="Tools I build with"
        text="The languages, frameworks, and tools I use across the stack, from interface to database."
      />

      <div className="skills__grid">
        {skillGroups.map((group, i) => (
          <article className="card skills__group" key={group.title} data-reveal style={{ "--d": i * 60 }}>
            <h3>{group.title}</h3>
            <ul className="badges">
              {group.items.map((item) => (
                <li className="badge" key={item.name}>
                  <TechIcon name={item.icon} size={18} />
                  {item.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
