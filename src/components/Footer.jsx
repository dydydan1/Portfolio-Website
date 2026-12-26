import { navItems, personal, socials } from "../data.js";
import Logo from "./Logo.jsx";

export default function Footer({ home = "" }) {
  return (
    <footer className="footer">
      <div className="footer__card">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo home={home} />
            <p>{personal.footerBlurb}</p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2>Pages</h2>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`${home}#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Social</h2>
            <ul>
              {socials
                .filter((social) => social.url)
                .map((social) => (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noreferrer">
                      {social.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <p className="footer__wordmark" aria-hidden="true">
          {personal.shortName}
        </p>

        <div className="footer__bar">
          <span>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </span>
          <span>Built with React</span>
        </div>
      </div>
    </footer>
  );
}
