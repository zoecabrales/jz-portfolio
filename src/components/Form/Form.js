import "./FormStyles.css";
import "../common/SectionHeadingStyles.css";
import React from "react";

const EMAIL = "jirehzoe@gmail.com";

const Form = () => {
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
    <div className="form">
      <h2 className="section-heading">Contact</h2>
      <p className="form-intro">
        Let’s have a chat. This opens a draft in your email app, or you can
        write to me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Full Name</label>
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
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Type your message here"
          required
        />
        <button type="submit" className="btn">
          Open email draft
        </button>
      </form>
      <div className="or-divider">
        <span>OR</span>
      </div>
      <div className="resume-download">
        <a
          href="https://drive.google.com/file/d/1sf0k4StPm2lKF3TPjx6-XOi3gnVNLtMy/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          aria-label="Download resume"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
};

export default Form;
