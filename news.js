import partnershipImg from '../assets/images/partnership.jpg';
import eventsImg from '../assets/images/events.jpg';
import announcementImg from '../assets/images/announcement.jpg';

export const newsItems = [
  {
    id: 'partnership',
    image: partnershipImg,
    width: 656,
    height: 448,
    alt: 'Memorandum of Understanding signing ceremony between Alibaba Cloud and Alkhidmat Foundation',
    tag: 'Partnerships',
    dateISO: '2026-05-04',
    dateLabel: '4 May 2026',
    title: 'Alibaba Cloud and Alkhidmat Foundation...',
    excerpt:
      'Alibaba Cloud and Alkhidmat Foundation Pakistan have signed an MoU in Islamabad to establish new opportunities.',
    href: '#news',
  },
  {
    id: 'convocation',
    image: eventsImg,
    width: 656,
    height: 448,
    alt: 'Graduates at the Bano Qabil 4th Annual Convocation',
    tag: 'Events',
    dateISO: '2026-07-20',
    dateLabel: '20 July 2026',
    title: 'BanoQabil 4th Annual Convocation',
    excerpt:
      "Pakistan's largest convocation, held at UBL Sports Complex, Karachi, celebrating more than 10,000 graduates.",
    href: '#news',
  },
  {
    id: 'registration',
    image: announcementImg,
    width: 656,
    height: 448,
    alt: 'Registrations open for the Bano Qabil 5.0 Fall Session',
    tag: 'Announcements',
    dateISO: '2026-08-01',
    dateLabel: '1 August 2026',
    title: 'Registration Open for BanoQabil 5.0 Fall Session',
    excerpt: 'Enrol now in 100% free industry-based IT courses and take the next step towards your future.',
    href: '#news',
  },
];
