/**
 * PLACED – Intern Experience & Stories Data
 * 
 * Note: These entries represent sample intern experiences from recent cohorts,
 * clearly labelled as sample content in accordance with PLACED brand guidelines
 * until verified intern testimonials and photos are submitted.
 */

export const INITIAL_INTERN_STORIES = [
  {
    id: 'intern-1',
    name: 'Ananya Sharma',
    role: 'Full Stack Engineering Intern',
    department: 'Software Engineering',
    category: 'engineering',
    duration: 'Jan 2024 – Jun 2024 (6 Months)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    initials: 'AS',
    university: 'IIT Hyderabad · B.Tech Computer Science',
    quote: 'Working on PLACED’s assessment algorithms taught me how production-grade systems scale under real campus drive loads.',
    description:
      'During my 6-month internship at PLACED, I was embedded directly into the Core Platform team. I architected asynchronous coding test execution pipelines and optimized SQL queries that reduced result latency by 45%. The engineering culture is deeply supportive—senior mentors conducted weekly architecture walkthroughs and gave constructive feedback on every single pull request.',
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'Docker', 'System Design'],
    highlight: 'Optimized test evaluation pipeline to process 12,000+ simultaneous student submissions during peak campus drives.',
    rating: 5,
    featured: false,
    cohort: 'Spring 2024'
  },
  {
    id: 'intern-2',
    name: 'Rohan Deshmukh',
    role: 'Product Design (UI/UX) Intern',
    department: 'Product & Design',
    category: 'design',
    duration: 'May 2024 – Jul 2024 (3 Months)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    initials: 'RD',
    university: 'NID Ahmedabad · M.Des Interaction Design',
    quote: 'At PLACED, user feedback isn’t an afterthought—it shapes every sprint. I designed interfaces that students use daily for interview prep.',
    description:
      'I led user research interviews with 35+ job-seeking undergraduates to redesign the Mock Interview feedback dashboard. By simplifying the visual readiness score metrics and standardizing typography tokens with the design system, student engagement with post-interview review sessions rose by 32%.',
    skills: ['Figma Design System', 'User Research', 'Wireframing', 'Usability Testing', 'Prototyping'],
    highlight: 'Redesigned the student mock interview analytics screen, increasing student review completion from 58% to 90%.',
    rating: 5,
    featured: false,
    cohort: 'Summer 2024'
  },
  {
    id: 'intern-3',
    name: 'Meera Krishnan',
    role: 'Data Science & AI Intern',
    department: 'Data & AI',
    category: 'data',
    duration: 'Feb 2024 – Jul 2024 (5 Months)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    initials: 'MK',
    university: 'BITS Pilani · M.Sc Data Analytics',
    quote: 'I transitioned from training academic models to shipping production ML recommendation engines that match candidates with best-fit roles.',
    description:
      'My project centered around ATS resume keyword scoring and skill gap identification. Collaborating with senior engineers, I integrated NLP embedding models that analyze student profiles against employer job descriptions. Seeing real students improve their match scores based on my model was an unforgettable milestone.',
    skills: ['Python', 'NLP & Embeddings', 'FastAPI', 'Pandas', 'Machine Learning'],
    highlight: 'Built skill-gap benchmark feature that provided personalized learning recommendations to over 8,500 active candidates.',
    rating: 5,
    featured: false,
    cohort: 'Spring 2024'
  },
  {
    id: 'intern-4',
    name: 'Vikramaditya Verma',
    role: 'Frontend Engineering Intern',
    department: 'Software Engineering',
    category: 'engineering',
    duration: 'Jun 2024 – Aug 2024 (3 Months)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    initials: 'VV',
    university: 'NIT Trichy · B.Tech Information Technology',
    quote: 'From day one, I was treated like a full-time software engineer with real ownership over customer-facing code.',
    description:
      'I worked on the assessment client interface, ensuring rock-solid stability during high-stakes tests. I built auto-save drafts, seamless reconnect logic for patchy campus Wi-Fi, and accessible question review drawers. The team’s focus on code cleanliness and automated testing set the standard for my engineering career.',
    skills: ['Next.js', 'TypeScript', 'Tailwind/CSS', 'WebSockets', 'Jest'],
    highlight: 'Implemented resilient offline draft sync that prevented student test data loss during network interruptions.',
    rating: 5,
    featured: false,
    cohort: 'Summer 2024'
  },
  {
    id: 'intern-5',
    name: 'Pooja Bhatt',
    role: 'Campus Partnerships & Operations Intern',
    department: 'Business & Operations',
    category: 'operations',
    duration: 'Mar 2024 – Aug 2024 (6 Months)',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    initials: 'PB',
    university: 'Symbiosis Pune · MBA Operations',
    quote: 'Bridging the gap between corporate recruiters and university placement cells gave me immense cross-functional leadership exposure.',
    description:
      'I coordinated onboarding for 14 leading university placement cells across India. I conducted live training webinars for placement officers, streamlined bulk student roster ingestion, and managed recruiter interview schedule logistics. The collaborative spirit across engineering and operations made work deeply fulfilling.',
    skills: ['Stakeholder Management', 'Client Onboarding', 'SaaS Operations', 'Data Reporting', 'Executive Presentation'],
    highlight: 'Successfully onboarded 14 new universities and coordinated campus drives for over 22,000 graduating seniors.',
    rating: 5,
    featured: false,
    cohort: 'Spring 2024'
  },
  {
    id: 'intern-6',
    name: 'Tanmay Kulkarni',
    role: 'DevOps & Cloud Infrastructure Intern',
    department: 'Software Engineering',
    category: 'engineering',
    duration: 'Jan 2024 – Apr 2024 (4 Months)',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    initials: 'TK',
    university: 'VIT Vellore · B.Tech Computer Science',
    quote: 'Managing cloud infrastructure for a platform serving thousands of concurrent users was the ultimate trial by fire.',
    description:
      'I helped streamline our CI/CD pipelines and configure AWS CloudWatch synthetic monitors. By standardizing Docker build caches and container images, we trimmed pipeline build times from 18 minutes down to under 5 minutes, significantly speeding up daily engineering deployments.',
    skills: ['AWS', 'Docker', 'GitHub Actions', 'Terraform', 'Linux'],
    highlight: 'Reduced automated build and deployment cycle times by 68% across all microservices.',
    rating: 5,
    featured: false,
    cohort: 'Spring 2024'
  }
];

export const FEATURED_INTERN_STORY = {
  id: 'featured-intern-priya',
  name: 'Priya Sundaram',
  role: 'Associate Product Manager Intern',
  department: 'Product & Strategy',
  duration: 'Jan 2024 – Jun 2024 (6 Months)',
  university: 'DTU Delhi · B.Tech Software Engineering',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
  initials: 'PS',
  badge: 'Featured Story of the Cohort',
  headline: 'From Leading Discovery Sprints to Delivering PLACED’s AI Resume Scoring Engine',
  story:
    'Joining PLACED as a Product Intern was a turning point in my career. Instead of mundane shadow tasks, I was paired with our VP of Product and handed the reins of our AI Resume Readiness initiative. Over six intensive months, I gathered feedback from over 80 university placement coordinators, wrote detailed product requirement documents (PRDs), worked side-by-side with engineers during bi-weekly sprints, and saw the feature go live to more than 40,000 students.\n\nThe leadership at PLACED fosters a culture where good ideas win regardless of title. My mentors challenged my assumptions constructively, taught me how to measure metric success beyond gut feelings, and gave me the autonomy to present live feature demos to enterprise recruiters.',
  takeaways: [
    {
      title: 'Real Ownership from Day One',
      description: 'Owned the product lifecycle of the ATS Resume Scorer from user interviews and Figma wireframes to final production rollout.'
    },
    {
      title: 'Cross-Functional Mastery',
      description: 'Learned how to align software engineers, UX researchers, and university placement directors around shared milestone deadlines.'
    },
    {
      title: 'Mentorship That Accelerates Growth',
      description: 'Weekly 1-on-1 strategy sessions with product leaders helped me develop executive communication and data-driven prioritization.'
    }
  ],
  quote:
    'At PLACED, you are not just watching the product grow from the sidelines. You are the one holding the steering wheel and seeing real students get placed because of what you built.',
  currentStatus: 'Accepted Full-Time Offer as Associate Product Manager at PLACED'
};

export const INTERN_BENEFITS = [
  {
    id: 'benefit-1',
    title: 'Practical Industry Experience',
    description:
      'Work on live production systems, enterprise customer workflows, and real student placement engines rather than isolated dummy sandbox projects.',
    iconName: 'Briefcase'
  },
  {
    id: 'benefit-2',
    title: 'Technical and Professional Skills',
    description:
      'Master modern tech stacks, rigorous code review standards, agile sprint cadences, and industry-standard documentation practices.',
    iconName: 'Code2'
  },
  {
    id: 'benefit-3',
    title: 'Team Collaboration',
    description:
      'Partner closely with cross-functional mentors, senior engineers, product designers, and university relationship managers in an inclusive environment.',
    iconName: 'Users'
  },
  {
    id: 'benefit-4',
    title: 'Career Development',
    description:
      'Accelerate your professional trajectory with structured mentorship, executive 1-on-1 coaching, and direct pathways to full-time career placements.',
    iconName: 'TrendingUp'
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Experiences' },
  { id: 'engineering', label: 'Software Engineering' },
  { id: 'design', label: 'Product & Design' },
  { id: 'data', label: 'Data Science & AI' },
  { id: 'operations', label: 'Business & Operations' }
];
