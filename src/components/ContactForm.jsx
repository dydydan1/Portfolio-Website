import { useState } from "react";
import { contact, personal } from "../data.js";

const emptyForm = { name: "", email: "", projectType: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please choose a subject.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

// No backend exists, so a valid form opens the visitor's email app with the message filled in.
function buildMailto(values) {
  const subject = `${values.projectType} enquiry from ${values.name.trim()}`;
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }
    window.location.href = buildMailto(values);
    setOpened(true);
  };

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: update,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const error = (name) =>
    errors[name] && (
      <p className="field__error" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <form className="card contact-form" onSubmit={submit} noValidate data-reveal>
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input type="text" autoComplete="name" placeholder="Jane Smith" {...field("name")} />
        {error("name")}
      </div>

      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input type="email" autoComplete="email" placeholder="jane@example.com" {...field("email")} />
        {error("email")}
      </div>

      <div className="field">
        <label htmlFor="contact-projectType">Subject / project type</label>
        <select {...field("projectType")}>
          <option value="" disabled>
            Select...
          </option>
          {contact.projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {error("projectType")}
      </div>

      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea rows="5" placeholder="Tell me about your project..." {...field("message")} />
        {error("message")}
      </div>

      <button type="submit" className="btn btn--dark btn--block">
        Open in email app
      </button>
      <p className="contact-form__note" role="status">
        {opened
          ? "Your email app should now be open with the message filled in. Press send there."
          : "This opens your email app with your message filled in, ready to send."}
      </p>
    </form>
  );
}
