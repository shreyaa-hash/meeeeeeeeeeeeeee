export interface IdentityHighlight {
  number: string;
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  yearLabel: string;
  expectedGraduation: string;
}

export const ABOUT_COPY = {
  eyebrow: '02 / ABOUT ME',
  headingLine1: 'Engineering clarity.',
  headingLine2: 'Intelligent craft.',
  paragraphs: [
    'I am Shreya Gupta, a third-year B.Tech Computer Science and Engineering (IoT) student at NIET Greater Noida.',
    'I am a developer interested in building full-stack applications and integrating AI into practical digital experiences.',
  ],
  interests: [
    'Full-Stack Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Large Language Models',
    'RAG',
    'Problem Solving & DSA',
  ],
} as const;

export const IDENTITY_HIGHLIGHTS: readonly IdentityHighlight[] = [
  {
    number: '01',
    title: 'Full-Stack Development',
    description:
      'Architecting responsive frontends and structured backend APIs that feel cohesive from database to interface.',
  },
  {
    number: '02',
    title: 'AI, LLMs & RAG',
    description:
      'Exploring Machine Learning, Generative AI, and retrieval-augmented systems through practical, user-facing builds.',
  },
  {
    number: '03',
    title: 'Problem Solving & DSA',
    description:
      'Sharpening algorithmic thinking and clean systems design through consistent Data Structures & Algorithms practice.',
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech — Computer Science & Engineering (IoT)',
  institution: 'NIET Greater Noida',
  yearLabel: 'Third-Year Undergraduate',
  expectedGraduation: '2028',
};
