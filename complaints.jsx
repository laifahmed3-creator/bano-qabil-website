import React, { useState } from "react";
import "../styles/complaints.css";

export default function Complaints() {
  const [selectedCity, setSelectedCity] = useState(null); // null | "karachi" | "other"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    category: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedCity(null);
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      category: "General Inquiry",
      message: "",
    });
  };

  return (
    <main className="complaints-page">
      <section className="complaints-header">
        <h1>Complaints &amp; Contact</h1>
        <p>Have a concern or question? Select your city to continue.</p>
      </section>

      {selectedCity === null && (
        <div className="complaints-city-card">
          <div className="complaints-icon-circle" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>

          <h2>Which city do you belong to?</h2>
          <p>Select your city to continue.</p>

          <div className="complaints-city-actions">
            <button
              type="button"
              className="complaints-btn solid"
              onClick={() => setSelectedCity("karachi")}
            >
              Karachi
            </button>
            <button
              type="button"
              className="complaints-btn outline"
              onClick={() => setSelectedCity("other")}
            >
              Other City
            </button>
          </div>
        </div>
      )}

      {selectedCity !== null && !submitted && (
        <div className="complaints-form-card">
          <div className="complaints-form-top">
            <div>
              <h2>
                {selectedCity === "karachi"
                  ? "Karachi Support & Complaints"
                  : "Other City Support & Complaints"}
              </h2>
              <p>Fill out the form below and our team will get back to you.</p>
            </div>
            <button
              type="button"
              className="complaints-change-city"
              onClick={() => setSelectedCity(null)}
            >
              Change City
            </button>
          </div>

          <form className="complaints-form" onSubmit={handleSubmit}>
            <div className="complaints-field">
              <label htmlFor="c-name">Full Name</label>
              <input
                id="c-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="complaints-row">
              <div className="complaints-field">
                <label htmlFor="c-email">Email Address</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="complaints-field">
                <label htmlFor="c-phone">Phone Number</label>
                <input
                  id="c-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  required
                />
              </div>
            </div>

            {selectedCity === "other" && (
              <div className="complaints-field">
                <label htmlFor="c-city">Your City</label>
                <input
                  id="c-city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city name"
                  required
                />
              </div>
            )}

            <div className="complaints-field">
              <label htmlFor="c-category">Type</label>
              <select
                id="c-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Complaint">Complaint</option>
                <option value="Admissions Help">Admissions Help</option>
                <option value="Campus / Class Issue">Campus / Class Issue</option>
                <option value="Technical Support">Technical Support</option>
              </select>
            </div>

            <div className="complaints-field">
              <label htmlFor="c-message">Message / Details</label>
              <textarea
                id="c-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your concern or question..."
                required
              />
            </div>

            <button type="submit" className="complaints-btn solid full">
              Submit
            </button>
          </form>

          {selectedCity === "karachi" && (
            <div className="complaints-contact-info">
              <span>501, Quaideen Colony, Karachi</span>
              <span>•</span>
              <span>021-111-503-504 (Ext 194)</span>
              <span>•</span>
              <span>WhatsApp: 0317-8226244</span>
            </div>
          )}
        </div>
      )}

      {submitted && (
        <div className="complaints-city-card">
          <div className="complaints-icon-circle" aria-hidden="true">
            ✓
          </div>
          <h2>Submitted Successfully</h2>
          <p>
            Thank you, <strong>{formData.name}</strong>. Your message has been
            recorded and our team will contact you soon.
          </p>
          <button
            type="button"
            className="complaints-btn solid"
            onClick={handleReset}
          >
            Submit Another
          </button>
        </div>
      )}
    </main>
  );
}
