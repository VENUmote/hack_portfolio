import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import PageMeta from "../components/PageMeta.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { resumeData } from "../data.js";

export default function Contact() {
  const [status, setStatus] = useState({ kind: "", message: "" });
  const [sending, setSending] = useState(false);
  const lastSentAt = useRef(0);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get("company")) {
      setStatus({ kind: "error", message: "We couldn't accept this submission. Please email Mote directly." });
      return;
    }

    if (Date.now() - lastSentAt.current < 60_000) {
      setStatus({ kind: "error", message: "Please wait a minute before sending another message." });
      return;
    }

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus({
        kind: "error",
        message: "The contact form is not configured yet. Please use the direct email link below."
      });
      return;
    }

    setSending(true);
    setStatus({ kind: "info", message: "Sending your message…" });
    try {
      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: VITE_EMAILJS_PUBLIC_KEY }
      );
      lastSentAt.current = Date.now();
      form.reset();
      setStatus({ kind: "success", message: "Your message was sent. Thank you for reaching out." });
    } catch (error) {
      console.error("EmailJS contact submission failed:", error);
      setStatus({
        kind: "error",
        message: "Your message could not be sent. Please try again or email Mote directly."
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="page-content section-wrap contact-page">
      <PageMeta
        title="Contact Mote Venu — Software Developer"
        description="Contact Mote Venu about entry-level software development opportunities and projects."
      />
      <SectionHeading
        index="01"
        eyebrow="GET IN TOUCH"
        title="Start a"
        accent="conversation."
        description="For opportunities, project conversations, or a quick hello, send me a message."
      />
      <div className="contact-page-grid">
        <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Your name</span>
            <input name="from_name" type="text" autoComplete="name" minLength="2" maxLength="100" required />
          </label>
          <label className="form-field">
            <span>Email address</span>
            <input name="reply_to" type="email" autoComplete="email" maxLength="254" required />
          </label>
          <label className="form-field">
            <span>Subject</span>
            <input name="subject" type="text" minLength="3" maxLength="120" required />
          </label>
          <label className="form-field">
            <span>Message</span>
            <textarea name="message" rows="6" minLength="20" maxLength="5000" required />
          </label>
          <label className="honeypot" aria-hidden="true">
            Leave this field empty
            <input name="company" type="text" tabIndex="-1" autoComplete="off" />
          </label>
          <button className="button button-primary magic-trigger" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <span aria-hidden="true">↗</span>
          </button>
          <p className={`form-status${status.kind ? ` form-status-${status.kind}` : ""}`} id="contact-form-status" role="status" aria-live="polite">
            {status.message}
          </p>
        </form>

        <aside className="contact-sidebar">
          <article className="contact-panel glass-card">
            <div className="contact-orbit" aria-hidden="true"><span /><i /></div>
            <p className="eyebrow"><span className="section-number">MV</span> CONTACT DETAILS</p>
            <h2>Let’s make<br /><span className="gradient-text">something useful.</span></h2>
            <p className="contact-description">Open to entry-level Software Developer opportunities.</p>
            <p className="contact-note">{resumeData.location.toUpperCase()}</p>
          </article>
          <a className="contact-detail glass-card" href={`mailto:${resumeData.email}`}>
            <span className="card-index">EMAIL</span>
            <strong>{resumeData.email}</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="contact-detail glass-card" href={`tel:${resumeData.phoneHref}`}>
            <span className="card-index">PHONE</span>
            <strong>{resumeData.phone}</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <a className="contact-detail glass-card" href={resumeData.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="card-index">LINKEDIN</span>
            <strong>Mote Venu</strong>
            <span aria-hidden="true">↗</span>
          </a>
          <p className="emailjs-note">The form sends through EmailJS once the service, template, and public key are configured.</p>
        </aside>
      </div>
    </main>
  );
}
