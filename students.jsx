import React from 'react';
import "../styles/student.css";


const services = [
  {
    id: 1,
    title: 'Registration',
    description: 'Start your enrollment process',
    status: 'coming_soon',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="22" y1="11" x2="16" y2="11" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Admit Card',
    description: 'Generate your admit card & select test slot',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Interview Form',
    description: 'Download your interview result card',
    status: 'coming_soon',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Deposit Challan / Voucher',
    description: 'Download your security deposit voucher PDF',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Campus Selection',
    description: 'Select your preferred campus for the upcoming batch',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'ID Card',
    description: 'Download your official student ID card',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    id: 7,
    title: 'Classroom Schedule',
    description: 'View classroom timings and campus schedules',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 8,
    title: 'Check Examination Result',
    description: 'Examination Result 4.0 Spring And Summer',
    status: 'coming_soon',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    id: 9,
    title: 'Claim Refund',
    description: 'BanoQabil Refund Claim',
    status: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <line x1="12" y1="15" x2="16" y2="15" />
      </svg>
    ),
  },
  {
    id: 10,
    title: 'Convocation Passes',
    description: 'Download convocation Passes',
    status: 'coming_soon',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.8 11.3 2 22l10.7-3.79" />
        <path d="M4 3h.01" />
        <path d="M22 8h.01" />
        <path d="M15 2h.01" />
        <path d="M22 20h.01" />
        <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
      </svg>
    ),
  },
];

const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default function App() {
  return (
    <div className="app-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-shape hero-shape-left"></div>
        <div className="hero-shape hero-shape-right"></div>
        <div className="hero-content">
          <span className="hero-pill">Student Services</span>
          <h1 className="hero-title">Students Portal</h1>
          <h2 className="hero-subtitle">Access Your Services &amp; Results</h2>
          <p className="hero-description">
            Manage your refund claims and check examination results for BanoQabil programs
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <main className="main-content">
        <section className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="card-circle-accent"></div>
              <div className="card-icon-wrapper">{service.icon}</div>
              <div className="card-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.status === 'active' ? (
                  <a href={`#service-${service.id}`} className="card-action-link">
                    Access Service <ExternalLinkIcon />
                  </a>
                ) : (
                  <span className="card-badge-soon">
                    <ClockIcon /> Coming Soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Complaint Callout Banner */}
        <section className="complaint-banner">
          <div className="complaint-left">
            <div className="complaint-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="15" x2="12.01" y2="15" />
              </svg>
            </div>
            <div>
              <h4>Have a complaint or need help?</h4>
              <p>Submit a complaint or get in touch with our support team directly.</p>
            </div>
          </div>
          <button className="btn-solid">Complaints &amp; Contact &rarr;</button>
        </section>

        {/* Need Help Section */}
        <section className="need-help">
          <h2>Need Help?</h2>
          <p>
            If you have any questions or need assistance with refunds or results, please don&apos;t hesitate to contact us.
          </p>
          <div className="help-buttons">
            <button className="btn-pill-solid">Contact Support</button>
            <button className="btn-pill-outline">View FAQs</button>
          </div>
        </section>
      </main>

      {/* Floating Chatbot Button */}
      <button className="floating-bot-btn" aria-label="Chat Assistant">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v4" />
          <line x1="8" y1="16" x2="8.01" y2="16" />
          <line x1="16" y1="16" x2="16.01" y2="16" />
        </svg>
      </button>
    </div>
  );
}
