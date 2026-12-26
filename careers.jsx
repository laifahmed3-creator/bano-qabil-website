import React, { useState } from "react";
import "../styles/careers.css";

export default function Careers({ onNavigate = () => {} }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
  });
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [cvFile, setCvFile] = useState(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setSkillInput("");
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setError("CV file size must be 5MB or smaller.");
      return;
    }

    setError("");
    setCvFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.position) {
      setError("Please fill in all required fields.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", position: "" });
    setSkillInput("");
    setSkills([]);
    setCvFile(null);
    setSubmitted(false);
    setError("");
  };

  return (
    <main className="careers-page">
      {/* Hero Banner */}
      <section className="careers-hero">
        <div className="careers-hero-shape careers-hero-shape-left" />
        <div className="careers-hero-shape careers-hero-shape-right" />
        <div className="careers-hero-content">
          <span className="careers-pill">💼 Join Our Team</span>
          <h1>Career Opportunities</h1>
          <p>Be part of Pakistan&apos;s largest free IT training initiative</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="careers-content">
        {/* No Open Positions Banner */}
        <div className="careers-notice">
          <p>
            No open positions right now — but we&apos;re always happy to hear
            from talented people. Submit your CV below and we&apos;ll reach out
            when a matching role opens up.
          </p>
        </div>

        {/* Apply Now Form Card */}
        <div className="careers-card">
          <div className="careers-card-header">
            <h2>Apply Now</h2>
            <p>Fill in your details and upload your CV to apply for available positions</p>
          </div>

          {submitted ? (
            <div className="careers-success">
              <h3>Application Submitted!</h3>
              <p>
                Thank you, <strong>{formData.fullName}</strong>. We&apos;ve
                received your application for{" "}
                <strong>{formData.position}</strong>
                {cvFile ? ` along with ${cvFile.name}` : ""}.
              </p>
              <button
                type="button"
                className="careers-submit-btn"
                onClick={handleReset}
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form className="careers-form" onSubmit={handleSubmit}>
              {error && <div className="careers-error">{error}</div>}

              <div className="careers-field">
                <label htmlFor="fullName">👤 Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="careers-field">
                <label htmlFor="email">✉️ Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="careers-field">
                <label htmlFor="phone">📞 Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  required
                />
              </div>

              <div className="careers-field">
                <label htmlFor="position">💼 Position Applying For</label>
                <input
                  id="position"
                  name="position"
                  type="text"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="e.g., Full Stack Developer, UI/UX Designer, or Open for any position"
                  required
                />
              </div>

              <div className="careers-field">
                <label htmlFor="skillInput">🏷️ Skills</label>
                <div className="careers-skill-row">
                  <input
                    id="skillInput"
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleSkillKeyDown}
                    placeholder="Enter a skill and press Enter or click Add"
                  />
                  <button
                    type="button"
                    className="careers-add-btn"
                    onClick={handleAddSkill}
                  >
                    Add
                  </button>
                </div>

                {skills.length > 0 && (
                  <div className="careers-skill-tags">
                    {skills.map((skill) => (
                      <span className="careers-skill-tag" key={skill}>
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          aria-label={`Remove ${skill}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="careers-field">
                <label htmlFor="cvUpload">📄 Upload CV/Resume</label>
                <label htmlFor="cvUpload" className="careers-upload-box">
                  <input
                    id="cvUpload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    hidden
                  />
                  <span className="careers-upload-icon" aria-hidden="true">
                    ⬆️
                  </span>
                  <strong>
                    {cvFile ? cvFile.name : "Click to upload your CV"}
                  </strong>
                  <span>
                    {cvFile
                      ? `${(cvFile.size / 1024 / 1024).toFixed(2)} MB selected`
                      : "PDF or Word document (Max 5MB)"}
                  </span>
                </label>
              </div>

              <button type="submit" className="careers-submit-btn">
                💼 Submit Application
              </button>
            </form>
          )}
        </div>

        {/* Back to Home Link */}
        <button
          type="button"
          className="careers-back-link"
          onClick={() => {
            onNavigate("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          &larr; Back to Home
        </button>
      </section>
    </main>
  );
}
