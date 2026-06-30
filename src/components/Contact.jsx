import React, { useState } from "react";
import "../styles/contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    piece: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <section className="contact-section">
      <div className="contact-glow contact-glow-headline"></div>
      <div className="contact-glow contact-glow-form-side"></div>
      <div className="contact-glow contact-glow-form-bottom"></div>

      <div className="contact-grid">
        {/* Left column */}
        <div className="contact-left">
          <p className="contact-eyebrow">PRIVATE COMMISSIONS</p>
          <h2 className="contact-title">
            Begin a
            <br />
             <em>conversation</em>.
          </h2>
          <p className="contact-description">
            Tell us about the piece you have in mind. A senior designer
            will reach out within 24 hours to schedule a private
            consultation — in studio or virtually.
          </p>

          <div className="contact-info-block">
            <p className="contact-label">ATELIER</p>
            <p className="contact-value">By appointment only</p>
          </div>

          <div className="contact-info-block">
            <p className="contact-label">EMAIL</p>
            <p className="contact-value">studio@momaigems.com</p>
          </div>
        </div>

        {/* Right column - form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label className="contact-field-label">YOUR NAME</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label className="contact-field-label">EMAIL</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label className="contact-field-label">PHONE (OPTIONAL)</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label className="contact-field-label">THE PIECE YOU IMAGINE</label>
            <textarea
              name="piece"
              value={form.piece}
              onChange={handleChange}
              className="contact-textarea"
              rows={4}
            />
          </div>

          <button type="submit" className="contact-submit-btn">
            REQUEST CONSULTATION <span className="contact-submit-arrow">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
