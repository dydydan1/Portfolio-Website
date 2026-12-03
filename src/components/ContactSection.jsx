import { contact } from "../data.js";
import SectionHeading from "./SectionHeading.jsx";
import ContactForm from "./ContactForm.jsx";
import ContactInfoCard from "./ContactInfoCard.jsx";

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

      <div className="contact__grid">
        <ContactForm />
        <ContactInfoCard />
      </div>
    </section>
  );
}
