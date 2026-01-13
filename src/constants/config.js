// Navigation constants
export const NAV_LINKS = [
  { id: 1, label: 'Philosophy', href: '#philosophy' },
  { id: 2, label: 'Pricing', href: '#pricing' },
  { id: 3, label: 'Instructors', href: '#instructors' },
  { id: 4, label: 'Contact', href: '#contact' }
];

// Company info
export const COMPANY = {
  name: 'Educa Tutoring',
  tagline: 'Empowering Montreal\'s youth through structured, curriculum-aligned tutoring.',
  address: '9520 Blvd. Acadie, Suite 225\nMontreal, Quebec\nCanada'
};

// Pricing plans
export const PRICING_PLANS = [
  {
    id: 'drop-in',
    name: 'Drop-in Course',
    price: 35,
    period: 'per session',
    description: 'Perfect for trying us out',
    features: [
      'Single session access',
      'Choose your preferred instructor',
      'Small group learning (max 5 students)',
      'Curriculum-aligned content',
      'No commitment required',
      'Homework-help',
      'Exam prep'
    ],
    featured: false
  },
  {
    id: 'monthly',
    name: 'Monthly Access',
    price: 199,
    period: 'per month',
    description: 'Full access to all tutoring services',
    features: [
      'Unlimited session bookings',
      'Choose your preferred instructor',
      'Small group learning (max 5 students)',
      'Curriculum-aligned content',
      'Progress tracking and notes',
      'Direct parent-tutor messaging',
      'Homework-help & Exam prep',
      'Academic enrichment program',
      'Academic summer camp'
    ],
    featured: true
  }
];
