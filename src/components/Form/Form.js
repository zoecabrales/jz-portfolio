import "./FormStyles.css";
import React from "react";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { useWorld } from "../../context/WorldContext";
import { EMAIL, RESUME_URL } from "../data/links";

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/jireh-zoe-cabrales-74ba5164/",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
  { href: "https://github.com/zoecabrales", label: "GitHub", Icon: FaGithub },
  {
    href: "https://www.youtube.com/@jirehzoecabrales5060",
    label: "YouTube",
    Icon: FaYoutube,
  },
];

const Form = () => {
  const { world } = useWorld();

  // There is no mail server, so this opens a draft in the visitor's email app.
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `${data.get("message")}\n\n${data.get("name")}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={`page-section ${world.sections.contact ?? ""}`}>
      <div className="page-wrap contact-grid">
        <div>
          <h2 className="section-heading">{world.contactTitle ?? "Contact"}</h2>
          <p className="section-intro">
            Have a role or a project in mind? I’d like to hear about it.
          </p>
          <ul className="contact-details">
            <li>
              <a href={`mailto:${EMAIL}`} className="text-link">
                {EMAIL}
              </a>
            </li>
            <li>
              <a href="tel:+639453816177" className="text-link">
                +63 945-381-6177
              </a>
            </li>
            <li>Lapu-Lapu City, Cebu, Philippines</li>
          </ul>
          <ul className="contact-social">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View resume
          </a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />

          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" required />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={5} required />
          <button type="submit" className="btn">
            Open email draft
          </button>
          <p className="contact-note">
            This opens your email app with the message filled in.
          </p>
        </form>
      </div>
      {world.ContactEnd && <world.ContactEnd />}
    </section>
  );
};

export default Form;
