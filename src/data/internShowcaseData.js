/**
 * PLACED – Intern Experience Showcase Data
 * 
 * Note on authenticity:
 * These entries serve as structured sample intern experiences representing
 * typical roles at PLACED (Software Engineering, Product, Design, Operations).
 * They are clearly noted as sample profiles and can be seamlessly updated
 * or replaced with authentic submissions received via the submission form.
 */

export const EDITORIAL_STORIES = [
  {
    id: 'editorial-1',
    name: 'Ananya Sharma',
    role: 'Software Engineering Intern',
    department: 'Core Platform Engineering',
    duration: '6 Months · Jan – Jun 2024',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    initials: 'AS',
    experience:
      'During my internship, I worked directly with the core engineering team on PLACED’s assessment test execution pipeline. Rather than assigned toy tasks, I was responsible for refactoring asynchronous code evaluation queues to handle high-concurrency loads during campus placement drives. My mentor spent hours conducting thorough code reviews and teaching me architectural trade-offs, which transformed the way I write maintainable, production-ready software.',
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'Docker', 'System Design'],
    isSample: true
  },
  {
    id: 'editorial-2',
    name: 'Rohan Deshmukh',
    role: 'Product Design Intern',
    department: 'UI/UX & User Research',
    duration: '3 Months · May – Jul 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    initials: 'RD',
    experience:
      'I led user research interviews with graduating university students to identify friction in our interview readiness dashboard. Synthesizing qualitative findings into wireframes taught me how to advocate for the end user in engineering sprint planning sessions.',
    skills: ['Figma', 'User Research', 'Wireframing', 'Design Systems', 'Usability Testing'],
    isSample: true
  },
  {
    id: 'editorial-3',
    name: 'Meera Krishnan',
    role: 'Data Science & Analytics Intern',
    department: 'AI & Placement Intelligence',
    duration: '5 Months · Feb – Jun 2024',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    initials: 'MK',
    experience:
      'My project focused on benchmark skill-gap modeling. Working alongside senior engineers, I developed feature extractors that match candidate profile attributes with corporate recruitment criteria, seeing mathematical concepts directly translate to candidate placement opportunities.',
    skills: ['Python', 'NLP Embeddings', 'FastAPI', 'Pandas', 'Data Pipelines'],
    isSample: true
  },
  {
    id: 'editorial-4',
    name: 'Vikramaditya Verma',
    role: 'Frontend Engineering Intern',
    department: 'Web Applications',
    duration: '3 Months · Jun – Aug 2024',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    initials: 'VV',
    experience:
      'I built resilient offline auto-saving functionality for our online examination module. Experiencing real student testing environments helped me appreciate network reliability issues and taught me rigorous edge-case testing.',
    skills: ['React', 'JavaScript JSX', 'CSS Architecture', 'WebSockets', 'Jest'],
    isSample: true
  },
  {
    id: 'editorial-5',
    name: 'Pooja Bhatt',
    role: 'Campus Relations & Operations Intern',
    department: 'Institutional Partnerships',
    duration: '4 Months · Feb – May 2024',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    initials: 'PB',
    experience:
      'I coordinated onboarding sessions with university placement coordinators and monitored candidate test participation rosters. The cross-functional exposure between technology and institutional stakeholders gave me immense confidence in operations management.',
    skills: ['Stakeholder Communication', 'Operational Workflows', 'Client Training', 'Data Reporting'],
    isSample: true
  }
];

export const CLOSER_LOOK_PILLARS = [
  {
    id: 'pillar-1',
    title: 'Real-world project exposure',
    icon: 'Workflow',
    description:
      'Interns contribute directly to features used by students and recruitment teams, working inside production codebases rather than isolated sandbox exercises.',
    points: [
      'Direct contribution to production code and live student portals',
      'Participation in bi-weekly product planning and sprint reviews',
      'Exposure to real campus hiring deadlines and institutional workflows'
    ]
  },
  {
    id: 'pillar-2',
    title: 'Technical skill development',
    icon: 'Cpu',
    description:
      'Daily peer code reviews, architectural discussions, and modern development standards help interns elevate their engineering and design craftsmanship.',
    points: [
      'Comprehensive code reviews focusing on scalability and readability',
      'Practical exposure to industry-standard toolchains and CI pipelines',
      'Emphasis on automated testing, documentation, and error handling'
    ]
  },
  {
    id: 'pillar-3',
    title: 'Teamwork and collaboration',
    icon: 'Network',
    description:
      'We believe strong products come from transparent communication. Interns are paired with dedicated mentors and collaborate across engineering, product, and operations.',
    points: [
      'Dedicated 1-on-1 mentorship sessions with senior practitioners',
      'Open design critiques and cross-departmental problem solving',
      'Constructive, welcoming team culture where questions are celebrated'
    ]
  },
  {
    id: 'pillar-4',
    title: 'Problem solving',
    icon: 'Target',
    description:
      'Interns tackle non-trivial engineering and product challenges, learning how to break down complex system requirements into manageable, testable components.',
    points: [
      'Deconstructing ambiguous requirements into clear milestone goals',
      'Evaluating architectural trade-offs between speed, cost, and maintainability',
      'Developing resilient fallback strategies for high-concurrency systems'
    ]
  },
  {
    id: 'pillar-5',
    title: 'Professional growth',
    icon: 'Rocket',
    description:
      'Beyond technical acumen, interns learn how to defend design decisions, present work to leadership, and build enduring confidence for their career journeys.',
    points: [
      'Practice presenting technical demos and PRDs to cross-functional leaders',
      'Constructive feedback loops on communication and personal leadership',
      'Guidance on resume building, portfolio curation, and career trajectory'
    ]
  }
];

export const INTERN_REFLECTIONS = [
  {
    id: 'quote-1',
    quote:
      'The biggest surprise of my internship was the degree of trust given to me. I wasn’t just shadowing—I was asked for my input during architectural reviews and felt like a true team member.',
    author: 'Tanmay Kulkarni',
    role: 'Cloud Infrastructure Intern',
    team: 'Platform Engineering',
    duration: '4 Months'
  },
  {
    id: 'quote-2',
    quote:
      'PLACED taught me that designing for students requires deep empathy. Watching real candidates navigate tests showed me how a subtle visual hierarchy decision impacts a candidate’s calm during an exam.',
    author: 'Sneha Sengupta',
    role: 'UX Research Intern',
    team: 'Product Design',
    duration: '3 Months'
  },
  {
    id: 'quote-3',
    quote:
      'My mentor never just gave me the answer. Instead, she asked guiding questions that helped me arrive at the solution myself. That style of mentorship built enduring confidence.',
    author: 'Karthik Nair',
    role: 'Full Stack Intern',
    team: 'Assessment Systems',
    duration: '6 Months'
  }
];
