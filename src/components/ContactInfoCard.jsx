import { contact, personal, socials } from "../data.js";
import { ArrowUpRight, Clock, Mail, MapPin } from "./Icons.jsx";

export default function ContactInfoCard() {
  const rows = [
    { icon: <Mail />, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: <MapPin />, label: "Location", value: personal.location },
    { icon: <Clock />, label: "Response time", value: contact.card.responseTime },
  ];

  return (
    <aside className="card card--dark contact-card" data-reveal style={{ "--d": 120 }}>
      <a className="contact-card__arrow" href={`mailto:${personal.email}`} aria-label={`Email ${personal.email}`}>
        <ArrowUpRight size={18} />
      </a>

      <div className="contact-card__intro">
        <p className="contact-card__status">
          <span className="status-dot" aria-hidden="true" />
          {contact.card.status}
        </p>
        <p className="contact-card__text">{contact.card.text}</p>
      </div>

      <ul className="contact-card__rows">
        {rows.map((row) => (
          <li key={row.label}>
            <span className="contact-card__icon">{row.icon}</span>
            <span>
              <span className="contact-card__label">{row.label}</span>
              {row.href ? <a href={row.href}>{row.value}</a> : <span>{row.value}</span>}
            </span>
          </li>
        ))}
      </ul>

      <ul className="contact-card__socials" aria-label="Social profiles">
        {socials
          .filter((social) => social.url)
          .map((social) => (
            <li key={social.label}>
              <a href={social.url} target="_blank" rel="noreferrer">
                {social.label}
                <ArrowUpRight size={12} />
              </a>
            </li>
          ))}
      </ul>
    </aside>
  );
}
