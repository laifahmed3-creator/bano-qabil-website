import React, { useState } from 'react';
import '../styles/Faculty.css';

// Verified from https://banoqabil.pk/faculty — append the remaining instructors here
const facultyData = [
  // Programming & Software Development Faculty
  {
    id: 1,
    name: 'Muzammil Bilwani',
    role: 'Head of Faculty',
    department: 'Programming & Software Development',
    bio: 'Senior Engineer at Careem with 10+ years in software development; leading the Software Development faculty at Bano Qabil.',
    isHead: true,
  },
  {
    id: 2,
    name: 'Abdul Basit Arif',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Full Stack Engineer, mentor, and startup founder blending 3+ years in IT with 6+ years of teaching.',
  },
  {
    id: 3,
    name: 'Abdul Munim Usmani',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Software engineer teaching CIT batches at Bano Qabil Al-Huda campus.',
  },
  {
    id: 4,
    name: 'Abdul Wasay',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Full Stack Software Developer and IT Instructor specializing in PHP, Laravel, and frontend technologies.',
  },
  {
    id: 5,
    name: 'Abdur Rehman Khan',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Computer Scientist (UBIT-KU) with a background in Python programming and Data Science, teaching CIT and Python.',
  },
  {
    id: 6,
    name: 'Adil Ahmed Shekhani',
    role: 'Lead Trainer',
    department: 'Programming & Software Development',
    bio: 'MERN Stack Lead Trainer with 3+ years of teaching experience and 12+ years in Accounts, Finance, Taxation, and HR.',
  },
  {
    id: 7,
    name: 'Ali Haider',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Full Stack Developer at Digital Plattform Sweden with 5+ years of dev experience (React, React Native, Angular, Node, Next.js, TypeScript) and 6+ years teaching.',
  },
  {
    id: 8,
    name: 'Ali Hassan',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Computer Science student focused on AI, data analytics, and BI with hands-on experience in SQL, Python, Power BI, and Excel.',
  },
  {
    id: 9,
    name: 'Alqama bin Shuja',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Full Stack Developer (React.js, Node.js, Express, MongoDB, MySQL) with nearly 4 years of experience, teaching Web Development.',
  },
  {
    id: 10,
    name: 'Amjad Aziz',
    role: 'Instructor',
    department: 'Programming & Software Development',
    bio: 'Instructor specializing in Data Analytics, Advanced Python Programming, and CIT with a BS in Artificial Intelligence.',
  },

  // E-Marketing Faculty
  {
    id: 11,
    name: 'Haris Mumtaz',
    role: 'Head of Faculty',
    department: 'E-Marketing',
    bio: 'Media & Marketing professional and mentor with 7+ years in social media, production, and anchoring.',
    isHead: true,
  },
  {
    id: 12,
    name: 'Abdullah Riaz',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Performance Marketing specialist, Media Buyer, and Digital Marketing educator with 5+ years of experience (Meta Ads, Google Ads, ecommerce).',
  },
  {
    id: 13,
    name: 'Bisma Qureshi',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'IT undergraduate and backend developer with a Digital Marketing diploma from IBA, specializing in WordPress and Meta Ads.',
  },
  {
    id: 14,
    name: 'Farjad Shahid',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Marketing Trainer with 8+ years of experience across diverse marketing domains.',
  },
  {
    id: 15,
    name: 'Hassan Ahmed Zubairi',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Digital Marketing professional with 4 years of experience; teaching since BQ 1.0 and has trained 1,000+ students.',
  },
  {
    id: 16,
    name: 'Hoorain Salman',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: '2x Award-Winning Instructor, Performance Marketer, and Content Creator who has scaled 30+ brands and mentored 700+ students.',
  },
  {
    id: 17,
    name: 'Iqra Parekh',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Software Engineer and digital professional with 6+ years of experience in development, digital marketing, and branding; trained 400+ learners.',
  },
  {
    id: 18,
    name: 'Ismail Ghazi',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: '10+ years in education and tech. Tech mentor for Marketing, CIT, and Python; Founder of D Designer & Edutech.',
  },
  {
    id: 19,
    name: 'Mahera Talib',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Digital marketing strategist, Director of Social Media at Doit Pakistan, and recipient of the Fakhar-e-Pakistan Award.',
  },
  {
    id: 20,
    name: 'Syed Mamin Raza',
    role: 'Instructor',
    department: 'E-Marketing',
    bio: 'Senior SEO Executive and BBA Marketing student specializing in SEO and broader digital marketing.',
  },
];

const departments = [
  'All',
  'Programming & Software Development',
  'E-Marketing',
];

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

const Faculty = () => {
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaculty = facultyData.filter((instructor) => {
    const matchesDept =
      selectedDept === 'All' || instructor.department === selectedDept;
    const matchesSearch =
      instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.bio.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <section className="faculty-page">
      <div className="faculty-hero">
        <span className="faculty-badge">Alkhidmat Bano Qabil Initiative</span>
        <h1>Expert Faculty &amp; Instructors</h1>
        <p>
          Learn from industry professionals, engineers, and mentors guiding
          students across Karachi and beyond.
        </p>
        <div className="faculty-count">
          Showing <strong>{filteredFaculty.length}</strong> of{' '}
          <strong>{facultyData.length}</strong> listed instructors
        </div>
      </div>

      <div className="faculty-controls">
        <div className="dept-filters">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              className={`dept-btn ${selectedDept === dept ? 'active' : ''}`}
              onClick={() => setSelectedDept(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="faculty-search"
          placeholder="Search instructor or skill..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="faculty-grid">
        {filteredFaculty.map((instructor) => (
          <article
            key={instructor.id}
            className={`faculty-card ${instructor.isHead ? 'is-head' : ''}`}
          >
            <div className="faculty-card-header">
              <div className="faculty-avatar">
                {getInitials(instructor.name)}
              </div>
              <div>
                <h2 className="faculty-name">{instructor.name}</h2>
                <span className="faculty-role">{instructor.role}</span>
              </div>
            </div>
            <span className="faculty-dept-tag">{instructor.department}</span>
            <p className="faculty-bio">{instructor.bio}</p>
          </article>
        ))}
      </div>

      {filteredFaculty.length === 0 && (
        <p className="faculty-empty">No instructors match your search.</p>
      )}
    </section>
  );
};

export default Faculty;
