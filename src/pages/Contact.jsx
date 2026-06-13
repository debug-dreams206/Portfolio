import { useState } from "react";
import { sendContactMessage } from "../api/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) next.email = "Enter your email.";
    else if (!EMAIL_REGEX.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Write a short message.";
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("submitting");
    setStatusMessage("");

    try {
      await sendContactMessage(form);
      setStatus("success");
      setStatusMessage("Message sent — thanks for reaching out! I'll reply by email soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setStatusMessage(err.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head">
          <p className="prompt">~/akhila $ ./contact.sh</p>
          <h2 className="section-title">Contact</h2>
          <p className="section-desc">
            Have a project in mind, a question, or just want to say hi? Send a message below or
            reach out directly.
          </p>
        </div>

        <div className="contact__grid">
          <form className="contact__form card" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p className="contact__error" id="name-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p className="contact__error" id="email-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p className="contact__error" id="message-error">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>

            {statusMessage && (
              <p className={`contact__status contact__status--${status}`} role="status">
                {statusMessage}
              </p>
            )}
          </form>

          <aside className="contact__details card">
            <h3 className="contact__details-title">Direct contact</h3>
            <ul className="contact__list">
              <li>
                <span className="contact__label">Email</span>
                <a href="mailto:malekarakhila2006@gmail.com">malekarakhila2006@gmail.com</a>
              </li>
              <li>
                <span className="contact__label">Phone</span>
                <a href="tel:+917989786855">+91 79897 86855</a>
              </li>
              <li>
                <span className="contact__label">GitHub</span>
                <a href="https://github.com/debug-dreams206" target="_blank" rel="noreferrer">
                  github.com/debug-dreams206
                </a>
              </li>
              <li>
                <span className="contact__label">LinkedIn</span>
                <a href="https://www.linkedin.com/in/akhila95733" target="_blank" rel="noreferrer">
                  linkedin.com/in/akhila95733
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>

      <style>{`
        .contact__grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 24px;
          align-items: start;
        }
        .contact__form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .contact__field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .contact__field label {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-dim);
          letter-spacing: 0.04em;
        }
        .contact__field input,
        .contact__field textarea {
          background: var(--surface-raised);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.92rem;
          resize: vertical;
          transition: border-color 0.2s ease;
        }
        .contact__field input:focus,
        .contact__field textarea:focus {
          border-color: var(--accent);
          outline: none;
        }
        .contact__field input::placeholder,
        .contact__field textarea::placeholder {
          color: var(--text-dim);
        }
        .contact__error {
          color: var(--danger);
          font-size: 0.78rem;
        }
        .contact__status {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
        }
        .contact__status--success {
          color: var(--accent-2);
          border-color: rgba(94, 234, 212, 0.3);
          background: var(--accent-2-soft);
        }
        .contact__status--error {
          color: var(--danger);
          border-color: rgba(255, 93, 108, 0.3);
          background: rgba(255, 93, 108, 0.08);
        }

        .contact__details-title {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 18px;
        }
        .contact__list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          list-style: none;
        }
        .contact__label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--accent);
          margin-bottom: 4px;
          letter-spacing: 0.04em;
        }
        .contact__list a {
          font-size: 0.92rem;
          color: var(--text);
          word-break: break-word;
          transition: color 0.2s ease;
        }
        .contact__list a:hover {
          color: var(--accent-2);
        }

        @media (max-width: 760px) {
          .contact__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
