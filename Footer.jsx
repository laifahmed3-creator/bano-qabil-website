import React from "react";
import "../styles/footer.css";


export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Student Portal', href: '#student-portal' },
    { label: 'Success Stories', href: '#success-stories' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Interview-Locations', href: '#interview-locations' },
    { label: 'Terms & Conditions', href: '#terms' },
    { label: 'Privacy Policy', href: '#privacy' },
  ];

  const popularCourses = [
    { label: 'Web Development', href: '#web-development' },
    { label: 'Mobile App Development', href: '#mobile-app-development' },
    { label: 'Artificial Intelligence', href: '#ai' },
    { label: 'Data Science', href: '#data-science' },
  ];

  return (
    <footer className="bq-footer">
      <div className="bq-footer-grid">
        <div className="bq-footer-brand-col">
          <div className="bq-footer-brand">
            <img
              src="/images/logo.png"
              alt="Bano Qabil Logo"
              className="bq-footer-logo"
            />
            <span className="bq-footer-title">Bano Qabil</span>
          </div>

          <p className="bq-footer-desc">
            Alkhidmat Foundation Pakistan Initiative - Empowering Pakistan&apos;s
            youth with world-class IT education and training programs to build a
            brighter digital future.
          </p>

          <div className="bq-footer-contact">
            <div>501, Quaideen Colony, Karachi, Pakistan</div>
            <div>021-111-503-504 (Ext 194)</div>
            <div>WhatsApp: 0317-8226244</div>
            <div>
              <a href="mailto:banoqabil.khi@alkhidmat.com">
                banoqabil.khi@alkhidmat.com
              </a>
            </div>
          </div>

          <div>
            <div className="bq-footer-app-title">Get the Bano Qabil App</div>
            <a href="#google-play" className="bq-play-btn">
              <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 2.5L13.5 12L3 21.5V2.5Z" fill="#00C4FF" />
                <path d="M13.5 12L17 8.5L5.2 2L13.5 12Z" fill="#00E676" />
                <path d="M13.5 12L5.2 22L17 15.5L13.5 12Z" fill="#FF3D00" />
                <path
                  d="M17 8.5L21 10.8C21.8 11.3 21.8 12.7 21 13.2L17 15.5L13.5 12L17 8.5Z"
                  fill="#FFC107"
                />
              </svg>
              <div className="bq-play-text">
                <span className="bq-play-sub">GET IT ON</span>
                <span className="bq-play-main">Google Play</span>
              </div>
            </a>
          </div>
        </div>

        <div>
          <h4 className="bq-footer-heading">Quick Links</h4>
          <ul className="bq-footer-list">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="bq-footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="bq-footer-heading">Popular Courses</h4>
          <ul className="bq-footer-list">
            {popularCourses.map((course) => (
              <li key={course.label}>
                <a href={course.href} className="bq-footer-link">
                  {course.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bq-footer-bottom">
        <p className="bq-footer-copy">© 2026 Bano Qabil. All rights reserved.</p>

        <div className="bq-footer-socials">
          <a href="#facebook" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>

          <a href="#twitter" aria-label="Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}