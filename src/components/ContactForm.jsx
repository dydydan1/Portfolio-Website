import { useState } from "react";
import { contact, personal } from "../data.js";

const emptyForm = { name: "", email: "", projectType: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Web3Forms emails each post to the inbox that contact.formAccessKey was made for.
const FORM_ENDPOINT = "https://api.web3forms.com/submit";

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
async function sendMessage(values, isBot) {
  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: contact.formAccessKey,
      from_name: "Portfolio contact",
      subject: `Portfolio: ${values.projectType} enquiry from ${values.name.trim()}`,
      name: values.name.trim(),
      email: values.email.trim(), // also the reply-to address
      message: values.message.trim(),
      botcheck: isBot || undefined, // left out for people
    }),
  }).catch(() => null); // offline, or a gateway error page without CORS headers
  const data = (await response?.json().catch(() => null)) ?? {};
  if (response?.ok && String(data.success) === "true") return "";
  const reason = data.message ?? data.body?.message;
  return reason ? String(reason).slice(0, 160) : "The email service isn't responding right now.";
}

const notes = {
  idle: "Your message goes straight to my inbox. I usually reply within 24 hours.",
  sending: "Sending... This can take a moment, so please keep this page open.",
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
    const reason = await sendMessage(values, form.elements.botcheck.checked);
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

      {/* Spam trap: hidden from people, bots tick it and Web3Forms drops the post. */}
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />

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
