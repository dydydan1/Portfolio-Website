import { useState } from "react";
import { contact, personal } from "../data.js";

const emptyForm = { name: "", email: "", projectType: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// FormSubmit forwards each post to personal.email. The first post sends an activation
// email there; nothing is delivered until that link is clicked.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${personal.email}`;

export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please choose a subject.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

function buildMailto(values) {
  const subject = `${values.projectType} enquiry from ${values.name.trim()}`;
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Returns "" when sent, or a short reason to show when it was not.
async function sendMessage(values, honey) {
  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.projectType,
      message: values.message.trim(),
      _subject: `Portfolio: ${values.projectType} enquiry from ${values.name.trim()}`,
      _replyto: values.email.trim(),
      _template: "table",
      _captcha: "false",
      _honey: honey,
    }),
  }).catch(() => null); // offline, or a gateway error page without CORS headers
  const data = (await response?.json().catch(() => null)) ?? {};
  if (response?.ok && String(data.success) === "true") return "";
  return data.message ? String(data.message).slice(0, 160) : "The email service isn't responding right now.";
}

const notes = {
  idle: "Your message goes straight to my inbox. I usually reply within 24 hours.",
  sending: "Sending... This can take up to a minute, so please keep this page open.",
  sent: "Thanks! Your message has been sent. I'll get back to you soon.",
};

export default function ContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [failure, setFailure] = useState({ reason: "", mailto: "" });

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }
    setStatus("sending");
    const reason = await sendMessage(values, form.elements._honey.value);
    if (reason) {
      // Keep what they typed and offer the email-app route instead.
      setFailure({ reason, mailto: buildMailto(values) });
      setStatus("error");
    } else {
      setValues(emptyForm);
      setStatus("sent");
    }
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

      {/* Spam trap: hidden from people, bots fill it in and FormSubmit drops the post. */}
      <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className="btn btn--dark btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p className={`contact-form__note contact-form__note--${status}`} role="status">
        {status === "error" ? (
          <>
            Sorry, the message couldn't be sent. {failure.reason} Please try again, or{" "}
            <a href={failure.mailto}>send it from your email app</a>.
          </>
        ) : (
          notes[status]
        )}
      </p>
    </form>
  );
}
