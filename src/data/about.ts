export interface IdentityHighlight {
  number: string;
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  expectedGraduation: string;
}

export const ABOUT_COPY = {
  eyebrow: 'A LITTLE ABOUT ME',
  headingLine1: 'Curious mind.',
  headingLine2: 'Builder at heart.',
  paragraphs: [
    'I’m Shreya Gupta, a Full-Stack Developer passionate about building AI-powered digital experiences.',
    'With a strong focus on DSA and problem-solving, I enjoy turning complex ideas into smart, scalable solutions. I love exploring emerging technologies, experimenting with AI and building products that solve real-world problems.',
  ],
} as const;

export const IDENTITY_HIGHLIGHTS: readonly IdentityHighlight[] = [
  {
    number: '01',
    title: 'Full-Stack Development',
    description:
      'Building responsive and functional digital experiences across the frontend and backend.',
  },
  {
    number: '02',
    title: 'AI & Innovation',
    description:
      'Exploring Machine Learning, NLP, LLMs, RAG and Generative AI through practical projects.',
  },
  {
    number: '03',
    title: 'DSA & Problem Solving',
    description:
      'Strengthening logical thinking and developing efficient solutions through consistent practice.',
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech — Computer Science & Engineering (IoT)',
  institution:
    'Noida Institute of Engineering and Technology (NIET), Greater Noida',
  expectedGraduation: '2028',
};
