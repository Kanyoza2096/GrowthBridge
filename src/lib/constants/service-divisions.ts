import { BRAND } from '@/lib/constants/brand';
import type { Service } from '@/lib/types/service';

/**
 * Canonical public profiles for Growthbridge's five core divisions.
 *
 * These are separate from the editable service catalogue in Supabase:
 * catalogue entries describe individual offerings, while these profiles
 * power the five stable division URLs used by the site navigation.
 */
export const DIVISION_SERVICES: Service[] = [
  {
    id: 'division-digital',
    slug: 'digital',
    title: 'Growthbridge Digital',
    division: 'digital',
    tagline: 'Transforming Ideas into Digital Reality',
    description:
      'We build cutting-edge digital solutions that drive growth. From responsive websites and progressive web apps to full-stack platforms and AI integrations — our youth-led team delivers enterprise-grade technology with startup agility.',
    icon: 'Monitor',
    color: BRAND.navy,
    features: [
      'Custom Web & Mobile Development',
      'UI/UX Design & Prototyping',
      'E-Commerce Solutions',
      'API Development & Integration',
      'Cloud Architecture & DevOps',
      'AI & Machine Learning Solutions',
    ],
    benefits: [
      'Scalable, future-proof technology',
      'Rapid development with agile methodology',
      'Dedicated team of skilled young developers',
      'Ongoing support and maintenance',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Understand your needs, goals, and audience' },
      { step: 2, title: 'Design', description: 'Create wireframes, prototypes, and visual designs' },
      { step: 3, title: 'Develop', description: 'Build with modern tech stacks and best practices' },
      { step: 4, title: 'Deploy', description: 'Launch, monitor, and optimize performance' },
    ],
    order: 1,
    status: 'published',
  },
  {
    id: 'division-business',
    slug: 'business',
    title: 'Growthbridge Business',
    division: 'business',
    tagline: 'Strategic Solutions for Sustainable Growth',
    description:
      'We provide strategic business consulting and solutions that help organizations scale. From brand strategy and market analysis to digital transformation roadmaps — we bridge the gap between vision and execution.',
    icon: 'TrendingUp',
    color: BRAND.green,
    features: [
      'Brand Strategy & Identity',
      'Market Research & Analysis',
      'Digital Marketing & SEO',
      'Business Process Optimization',
      'Financial Planning & Modeling',
      'Pitch Deck & Investor Relations',
    ],
    benefits: [
      'Data-driven strategic insights',
      'Comprehensive brand development',
      'Measurable growth outcomes',
      'Fresh perspectives from young innovators',
    ],
    process: [
      { step: 1, title: 'Assess', description: 'Evaluate current business landscape and challenges' },
      { step: 2, title: 'Strategize', description: 'Develop actionable growth strategies' },
      { step: 3, title: 'Execute', description: 'Implement solutions with measurable KPIs' },
      { step: 4, title: 'Scale', description: 'Optimize and expand for sustained growth' },
    ],
    order: 2,
    status: 'published',
  },
  {
    id: 'division-people',
    slug: 'people',
    title: 'Growthbridge People',
    division: 'people',
    tagline: 'Empowering Talent, Building Futures',
    description:
      'Our talent division connects skilled young professionals with opportunities. We provide mentorship, training, and placement services — building a pipeline of future-ready talent for the digital economy.',
    icon: 'Users',
    color: BRAND.orange,
    features: [
      'Talent Sourcing & Placement',
      'Skills Assessment & Matching',
      'Mentorship Programs',
      'Career Development Coaching',
      'Internship & Apprenticeship Programs',
      'Leadership Development',
    ],
    benefits: [
      'Access to vetted, skilled young talent',
      'Reduced hiring costs and time',
      'Diversity and fresh perspectives',
      'Community investment and social impact',
    ],
    process: [
      { step: 1, title: 'Identify', description: 'Map your talent needs and requirements' },
      { step: 2, title: 'Match', description: 'Connect with pre-vetted young professionals' },
      { step: 3, title: 'Develop', description: 'Provide ongoing mentorship and training' },
      { step: 4, title: 'Retain', description: 'Build long-term talent relationships' },
    ],
    order: 3,
    status: 'published',
  },
  {
    id: 'division-community',
    slug: 'community',
    title: 'Growthbridge Community',
    division: 'community',
    tagline: 'Stronger Communities, Greater Impact',
    description:
      'We design and implement community-focused programs that create lasting social impact. From digital literacy initiatives and youth workshops to community tech hubs — we believe in technology as a tool for social good.',
    icon: 'Heart',
    color: '#EC4899',
    features: [
      'Digital Literacy Programs',
      'Youth Workshops & Bootcamps',
      'Community Tech Hubs',
      'Social Impact Projects',
      'NGO & NPO Technology Support',
      'Environmental Sustainability Initiatives',
    ],
    benefits: [
      'Measurable community impact',
      'Sustainable program design',
      'Technology-driven solutions',
      'Youth-led community engagement',
    ],
    process: [
      { step: 1, title: 'Listen', description: 'Understand community needs and challenges' },
      { step: 2, title: 'Plan', description: 'Design inclusive, sustainable programs' },
      { step: 3, title: 'Implement', description: 'Execute with community participation' },
      { step: 4, title: 'Measure', description: 'Track impact and iterate for improvement' },
    ],
    order: 4,
    status: 'published',
  },
  {
    id: 'division-events',
    slug: 'events',
    title: 'Growthbridge Events',
    division: 'events',
    tagline: 'Experiences That Inspire and Connect',
    description:
      'We create memorable events that bring people together. From tech conferences and hackathons to training workshops and networking events — we design experiences that inspire innovation and foster collaboration.',
    icon: 'Calendar',
    color: '#8B5CF6',
    features: [
      'Tech Conferences & Summits',
      'Hackathons & Innovation Challenges',
      'Training Workshops & Seminars',
      'Networking & Mixer Events',
      'Virtual & Hybrid Event Production',
      'Corporate Team-Building Events',
    ],
    benefits: [
      'Professional event management',
      'Engaging, interactive formats',
      'Broad network and speaker access',
      'Hybrid and virtual event expertise',
    ],
    process: [
      { step: 1, title: 'Conceptualize', description: 'Define event vision, goals, and audience' },
      { step: 2, title: 'Curate', description: 'Design content, secure speakers, and venues' },
      { step: 3, title: 'Execute', description: 'Deliver seamless, memorable experiences' },
      { step: 4, title: 'Amplify', description: 'Post-event content, analytics, and follow-up' },
    ],
    order: 5,
    status: 'published',
  },
];

export function getDivisionServiceBySlug(slug: string): Service | null {
  return DIVISION_SERVICES.find((service) => service.slug === slug) ?? null;
}


/**
 * Resolve stable division routes before consulting the individual service
 * catalogue. The callback is used for all non-division service slugs.
 */
export async function resolvePublicServiceBySlug(
  slug: string,
  catalogueLookup: (slug: string) => Promise<Service | null>,
): Promise<Service | null> {
  const division = getDivisionServiceBySlug(slug);
  if (division) return division;
  return catalogueLookup(slug);
}
