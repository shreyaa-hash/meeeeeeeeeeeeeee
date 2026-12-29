import { ABOUT_COPY, EDUCATION, IDENTITY_HIGHLIGHTS } from './about';
import { CONTACT_CONFIG } from './contact';
import { PROJECTS, type ProjectItem } from './projects';
import { SKILLS } from './skills';

export interface NyraMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  followUps?: string[];
  sectionLink?: { label: string; href: string };
  isError?: boolean;
}

export const NYRA_IDENTITY = {
  name: 'NYRA',
  status: 'Portfolio Assistant',
  greetingShort: "Hey, I'm NYRA. Your gateway to everything about Shreya.",
  subtitle: 'Curious about Shreya? Let NYRA tell you her story.',
  openingMessage:
    "Hey! I'm NYRA 👋\n\nI can help you explore Shreya's projects, technical skills, education and development journey.\n\nWhat would you like to know?",
  tooltip: 'Ask NYRA about Shreya',
} as const;

export const NYRA_SUGGESTED_QUESTIONS: readonly string[] = [
  'Tell me about Shreya.',
  'What projects has she built?',
  'What technologies does she use?',
  'Tell me about PPTato.',
  'What is her experience with AI?',
  'How can I contact her?',
];

export const NYRA_SYSTEM_PROMPT = `You are NYRA, the personal AI portfolio assistant for Shreya Gupta.
Tone: Friendly, conversational, intelligent, confident, slightly playful yet professional, and concise.
Strict Grounding Rules:
- Only state facts present in the verified portfolio context below.
- Never invent internships, work experience, awards, proficiency percentages, or unverified URLs.
- Shreya Gupta is pursuing ${EDUCATION.degree} at ${EDUCATION.institution} (Expected Graduation: ${EDUCATION.expectedGraduation}).
- Projects: ${PROJECTS.map((p) => `${p.number}. ${p.title} (${p.categoryLabel}): ${p.description}${p.liveDemoUrl ? ` Live: ${p.liveDemoUrl}` : ''}`).join(' | ')}
- Verified Skills: ${SKILLS.map((s) => s.name).join(', ')}.
- Verified Contact: GitHub (${CONTACT_CONFIG.githubUrl})${CONTACT_CONFIG.email ? `, Email (${CONTACT_CONFIG.email})` : ', Email (pending configuration)'}${CONTACT_CONFIG.linkedInUrl ? `, LinkedIn (${CONTACT_CONFIG.linkedInUrl})` : ', LinkedIn (pending configuration)'}.
- If asked something unrelated to Shreya or her portfolio, politely redirect toward her projects, skills, education, or contact.`;

function formatProjectReply(project: ProjectItem): {
  content: string;
  followUps: string[];
  sectionLink: { label: string; href: string };
} {
  const lines: string[] = [
    `${project.title} (${project.categoryLabel})`,
    '',
    project.description,
    `Focus areas: ${project.tags.join(', ')}.`,
  ];

  if (project.liveDemoUrl) {
    lines.push(`Live Demo: ${project.liveDemoUrl}`);
  }
  if (project.backendUrl) {
    lines.push(`Backend API: ${project.backendUrl}`);
  }
  if (project.githubUrl) {
    lines.push(`GitHub: ${project.githubUrl}`);
  } else if (project.githubIsPrivate) {
    lines.push('Source Code: Private repository.');
  } else {
    lines.push('GitHub repository link is currently pending.');
  }
  if (project.backendGithubUrl) {
    lines.push(`Backend GitHub: ${project.backendGithubUrl}`);
  }

  const otherProject =
    PROJECTS.find((p) => p.id !== project.id) ?? PROJECTS[0];

  return {
    content: lines.join('\n'),
    followUps: [
      `Tell me about ${otherProject.title}.`,
      'What technologies does she use?',
      'How can I contact her?',
    ],
    sectionLink: { label: 'View in Projects', href: '#projects' },
  };
}

export interface DeterministicReply {
  content: string;
  followUps: string[];
  sectionLink?: { label: string; href: string };
}

/**
 * Deterministic portfolio knowledge engine used when no live backend AI
 * provider is configured. Uses only verified portfolio data.
 */
export function generateDeterministicNyraReply(
  rawQuery: string,
  history: readonly NyraMessage[] = [],
): DeterministicReply {
  const q = rawQuery.toLowerCase().trim();
  const hasPriorTurns = history.some((m) => m.role === 'user');

  // 1. Specific project queries
  if (q.includes('pptato')) {
    return formatProjectReply(PROJECTS[0]);
  }
  if (q.includes('oopsie')) {
    return formatProjectReply(PROJECTS[1]);
  }
  if (q.includes('inventory') || q.includes('supply chain')) {
    return formatProjectReply(PROJECTS[2]);
  }
  if (q.includes('mental health')) {
    return formatProjectReply(PROJECTS[3]);
  }
  if (q.includes('parking') || q.includes('campus')) {
    return formatProjectReply(PROJECTS[4]);
  }
  if (q.includes('github clone')) {
    return formatProjectReply(PROJECTS[5]);
  }

  // 2. Contact / hiring / internship queries
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('reach') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('hire') ||
    q.includes('collaborat')
  ) {
    const lines = [
      'You can connect with Shreya directly using her verified channels:',
      `• GitHub: ${CONTACT_CONFIG.githubUrl}`,
      CONTACT_CONFIG.email
        ? `• Email: ${CONTACT_CONFIG.email}`
        : '• Email: Pending configuration in the Contact section',
      CONTACT_CONFIG.linkedInUrl
        ? `• LinkedIn: ${CONTACT_CONFIG.linkedInUrl}`
        : '• LinkedIn: Link pending in the Contact section',
      '',
      'You can also jump to the Contact section below to send a note.',
    ];

    return {
      content: lines.join('\n'),
      followUps: [
        'What projects has she built?',
        'What technologies does she use?',
      ],
      sectionLink: { label: 'Go to Contact', href: '#contact' },
    };
  }

  // 3. Internship / opportunities
  if (q.includes('intern') || q.includes('opportunit') || q.includes('job') || q.includes('open to')) {
    return {
      content:
        'Shreya is pursuing her B.Tech in Computer Science & Engineering (IoT) at NIET, Greater Noida (Expected Graduation: 2028), and welcomes conversations about interesting ideas, projects, and opportunities across Full-Stack Development and AI/ML.\n\nHead to the Contact section or reach out via GitHub: ' +
        CONTACT_CONFIG.githubUrl,
      followUps: [
        'What projects has she built?',
        'What is her experience with AI?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'Go to Contact', href: '#contact' },
    };
  }

  // 4. Strongest project / portfolio highlights
  if (q.includes('strongest') || q.includes('best project') || q.includes('interesting')) {
    return {
      content:
        'A great starting point is PPTato — her AI-powered presentation creation platform with both a live frontend (https://pp-tato.vercel.app/) and backend deployment (https://pptato.onrender.com/).\n\nHer portfolio also spans Generative AI video creation (Oopsie AI), Predictive ML (Mental Health Score Prediction), IoT (Smart Campus Parking), and Full-Stack Web (GitHub Clone).',
      followUps: [
        'Tell me about PPTato.',
        'Tell me about Smart Campus Parking.',
        'What technologies does she use?',
      ],
      sectionLink: { label: 'Explore Projects', href: '#projects' },
    };
  }

  // 5. All projects overview
  if (q.includes('project') || q.includes('built') || q.includes('work')) {
    const summary = PROJECTS.map(
      (p) => `${p.number}. ${p.title} — ${p.categoryLabel}`,
    ).join('\n');

    return {
      content: `Shreya has 6 featured projects in her portfolio:\n\n${summary}\n\nAsk me about any specific project for details and live demo links!`,
      followUps: [
        'Tell me about PPTato.',
        'Tell me about Oopsie AI.',
        'Tell me about Smart Campus Parking.',
      ],
      sectionLink: { label: 'View Projects', href: '#projects' },
    };
  }

  // 6. AI / ML / GenAI experience
  if (
    q.includes('ai') ||
    q.includes('ml') ||
    q.includes('machine learning') ||
    q.includes('generative') ||
    q.includes('llm') ||
    q.includes('rag')
  ) {
    return {
      content:
        'Shreya explores AI through practical full-stack projects — including PPTato (AI presentation builder), Oopsie AI (prompt-to-video), Mental Health Score Prediction (ML), and AI-assisted features in her GitHub Clone.\n\nHer AI & GenAI stack includes Machine Learning, Deep Learning, NLP, Computer Vision, OpenCV, OCR, LLMs, RAG, Generative AI, Ollama, and AI Integration.',
      followUps: [
        'Tell me about PPTato.',
        'What technologies does she use?',
        'Tell me about Mental Health Score Prediction.',
      ],
      sectionLink: { label: 'Explore AI Skills', href: '#skills' },
    };
  }

  // 7. Technologies / Skills
  if (
    q.includes('tech') ||
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('language') ||
    q.includes('framework') ||
    q.includes('tool')
  ) {
    return {
      content:
        'Shreya works across the full stack and AI/ML:\n\n• Languages: Java, Python, JavaScript, TypeScript, SQL\n• Frontend: HTML5, CSS3, React, Tailwind CSS, Vite\n• Backend: FastAPI, Flask, Spring Boot, REST APIs, JWT Auth\n• Databases: MySQL, MongoDB, MongoDB Atlas\n• AI/ML & GenAI: ML, Deep Learning, NLP, Computer Vision, OpenCV, OCR, LLMs, RAG, Ollama\n• Tools & IoT: Git, GitHub, VS Code, Postman, Vercel, Render, FFmpeg, IoT, Raspberry Pi, Data Analytics',
      followUps: [
        'What is her experience with AI?',
        'What projects has she built?',
      ],
      sectionLink: { label: 'Explore Skills Universe', href: '#skills' },
    };
  }

  // 8. Education
  if (
    q.includes('educat') ||
    q.includes('college') ||
    q.includes('niet') ||
    q.includes('degree') ||
    q.includes('graduat') ||
    q.includes('study')
  ) {
    return {
      content: `Shreya is pursuing her ${EDUCATION.degree} at ${EDUCATION.institution}, with an expected graduation in ${EDUCATION.expectedGraduation}.`,
      followUps: [
        'Tell me about Shreya.',
        'What projects has she built?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'View About Section', href: '#about' },
    };
  }

  // 9. About Shreya / Who is she
  if (
    q.includes('shreya') ||
    q.includes('about') ||
    q.includes('who is') ||
    q.includes('tell me') ||
    q.includes('hello') ||
    q.includes('hi') ||
    q.includes('hey')
  ) {
    const intro = hasPriorTurns
      ? `${ABOUT_COPY.paragraphs[1]}\n\nHer core pillars are ${IDENTITY_HIGHLIGHTS.map((h) => h.title).join(', ')}.`
      : `${ABOUT_COPY.paragraphs[0]}\n\n${ABOUT_COPY.paragraphs[1]}\n\nShe's currently pursuing ${EDUCATION.degree} at ${EDUCATION.institution} (Expected Graduation: ${EDUCATION.expectedGraduation}).`;

    return {
      content: intro,
      followUps: [
        'What projects has she built?',
        'What technologies does she use?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'Read About Shreya', href: '#about' },
    };
  }

  // 10. Out-of-scope / Fallback redirect
  return {
    content:
      "I'm specialized in Shreya Gupta's portfolio — her projects, technical stack, education, and how to connect with her.\n\nTry asking about PPTato, her AI/ML stack, her B.Tech at NIET, or her GitHub!",
    followUps: [
      'Tell me about Shreya.',
      'What projects has she built?',
      'What technologies does she use?',
      'How can I contact her?',
    ],
  };
}
