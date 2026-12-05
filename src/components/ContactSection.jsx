import { contact, personal } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import ContactForm from "./ContactForm.jsx";
import ContactInfoCard from "./ContactInfoCard.jsx";
import { ArrowUpRight } from "./Icons.jsx";

export default function ContactSection() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title={contact.heading}
        text={contact.intro}
        align="left"
      />
      <a className="btn btn--light contact__cv" href={personal.resumeUrl} download="Razonado_CV.pdf" data-reveal>
        Download CV
        <ArrowUpRight size={16} />
      </a>

      <div className="contact__grid">
        <ContactForm />
        <ContactInfoCard />
      </div>
    </section>
  );
}
