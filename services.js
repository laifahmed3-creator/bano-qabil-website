import itTrainingImg from '../assets/images/it-training.jpg';
import incubationImg from '../assets/images/incubation.jpg';
import jobPortalImg from '../assets/images/job-portal.jpg';

export const services = [
  {
    id: 'training',
    number: '01',
    image: itTrainingImg,
    width: 648,
    height: 512,
    alt: 'Students taking part in IT training',
    title: 'Advanced IT Training',
    text: 'Master the digital landscape with our industry-aligned curriculum. We bridge the gap between academic theory and technical practicality.',
    href: '#services',
  },
  {
    id: 'incubation',
    number: '02',
    image: incubationImg,
    width: 648,
    height: 512,
    alt: 'Strategic incubation centre at Bano Qabil',
    title: 'Strategic Incubation Centre',
    text: "Incubate from startup to professional through Bano's strategic incubation. Build a high-impact portfolio that proves your expertise.",
    href: '#services',
  },
  {
    id: 'jobs',
    number: '03',
    image: jobPortalImg,
    width: 648,
    height: 512,
    alt: 'Bano Qabil dedicated job portal, Qabil.jobs',
    title: 'Dedicated Job Portal',
    text: "We don't just train; we connect. Access exclusive job opportunities, internships and career coaching to secure your future.",
    href: '#services',
  },
];
