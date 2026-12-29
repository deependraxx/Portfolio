import React, { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from "react-icons/fi";
import "./Contact.css";

const EMAIL = "deependrasingh404e@gmail.com";
const WEB3FORMS_KEY = "df6049f8-cc7c-4552-b4fa-7c744f7b7b35";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFeedback("Message sent. Thanks for reaching out — I'll reply soon.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(
          result.message || "Something went wrong. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send right now. Please try again or email me directly."
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="section-eyebrow">Contact</p>
            <h2 className="section-title">Let's build something reliable.</h2>
            <p className="contact-copy">
              My inbox is open for software engineering, DevOps, and full-stack
              opportunities — or just a conversation about systems and code.
            </p>

            <div className="email-box">
              <a href={`mailto:${EMAIL}`} className="email-value">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="copy-button"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <FiCheck size={14} aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <FiCopy size={14} aria-hidden="true" /> Copy
                  </>
                )}
              </button>
            </div>

            <div className="contact-socials">
              <a
                href="https://www.linkedin.com/in/deependraxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                LinkedIn <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/deependraxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                GitHub <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
            <input
              type="hidden"
              name="subject"
              value="New message from portfolio"
            />
            <input
              type="checkbox"
              name="botcheck"
              className="sr-only"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="field-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the role, project, or idea..."
                required
              />
            </div>

            {feedback && (
              <p
                className={`form-feedback ${
                  status === "success" ? "is-success" : "is-error"
                }`}
                role="status"
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary submit-button"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                "Sending..."
              ) : (
                <>
                  Send Message <FiSend size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
