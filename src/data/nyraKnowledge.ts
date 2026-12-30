import { ABOUT_COPY, EDUCATION, IDENTITY_HIGHLIGHTS } from './about';
import { CONTACT_CONFIG } from './contact';
import {
  GITHUB_PROFILE_URL,
  type PinnedProject,
} from '../services/githubPinned';

export interface NyraMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  followUps?: string[];
  sectionLink?: { label: string; href: string };
  isError?: boolean;
}

export interface PinnedProjectsContextState {
  status: 'loading' | 'success' | 'error';
  projects: readonly PinnedProject[];
  errorMessage?: string | null;
}

export const NYRA_IDENTITY = {
  name: 'NYRA',
  status: 'Portfolio Assistant',
  greetingShort: "Hey, I'm NYRA. Your gateway to everything about Shreya.",
  subtitle: 'Curious about Shreya? Let NYRA tell you her story.',
  openingMessage:
    "Hey! I'm NYRA 👋\n\nI can help you explore Shreya's pinned GitHub projects, technical skills, education and development journey.\n\nWhat would you like to know?",
  tooltip: 'Ask NYRA about Shreya',
} as const;

export function buildSuggestedQuestions(
  projects: readonly PinnedProject[],
): string[] {
  const base = [
    'Tell me about Shreya.',
    'What are your pinned projects?',
    'What technologies does she use?',
  ];

  const dynamicProjectChip =
    projects.length > 0 ? [`Tell me about ${projects[0].name}.`] : [];

  return [...base, ...dynamicProjectChip, 'How can I contact her?'];
}

export function buildProjectFollowUps(
  projects: readonly PinnedProject[],
  excludeId?: string,
): string[] {
  const candidates = projects
    .filter((p) => p.id !== excludeId)
    .slice(0, 2)
    .map((p) => `Tell me about ${p.name}.`);

  return [
    ...candidates,
    'What technologies does she use?',
    'How can I contact her?',
  ].slice(0, 3);
}

export function findMatchingPinnedProject(
  rawQuery: string,
  projects: readonly PinnedProject[],
): PinnedProject | null {
  const q = rawQuery.toLowerCase().trim();
  const normalizedQ = q.replace(/[^a-z0-9]/g, '');

  for (const project of projects) {
    const rawName = project.name.toLowerCase();
    const cleanName = rawName.replace(/[^a-z0-9]/g, '');
    if (
      q.includes(rawName) ||
      (cleanName.length >= 3 && normalizedQ.includes(cleanName))
    ) {
      return project;
    }
  }

  return null;
}

export function formatPinnedProjectDetail(
  project: PinnedProject,
  allProjects: readonly PinnedProject[],
  readmeExcerpt?: string | null,
): DeterministicReply {
  const stack = Array.from(
    new Set([...project.languages, ...project.topics]),
  ).slice(0, 6);

  const lines: string[] = [
    `${project.name}${project.primaryLanguage ? ` · ${project.primaryLanguage}` : ''}`,
    '',
  ];

  if (project.description) {
    lines.push(project.description);
  } else {
    lines.push('No short description is set on GitHub for this repository yet.');
  }

  if (readmeExcerpt) {
    lines.push('', `From README: ${readmeExcerpt}`);
  } else if (!project.description) {
    lines.push(
      'Detailed README documentation is not available via the API for this repository.',
    );
  }

  if (stack.length > 0) {
    lines.push('', `Tech stack: ${stack.join(', ')}`);
  }

  lines.push(`GitHub: ${project.url}`);
  if (project.homepageUrl) {
    lines.push(`Live Demo: ${project.homepageUrl}`);
  }

  return {
    content: lines.join('\n'),
    followUps: buildProjectFollowUps(allProjects, project.id),
    sectionLink: { label: 'View Projects', href: '#projects' },
  };
}

export interface DeterministicReply {
  content: string;
  followUps: string[];
  sectionLink?: { label: string; href: string };
}

function formatProjectsStateFallback(
  state: PinnedProjectsContextState,
): DeterministicReply | null {
  if (state.status === 'loading') {
    return {
      content:
        'Syncing Shreya’s currently pinned repositories from GitHub right now. Please try again in a moment, or check the Projects section.',
      followUps: ['Tell me about Shreya.', 'What technologies does she use?'],
      sectionLink: { label: 'View Projects', href: '#projects' },
    };
  }

  if (state.status === 'error') {
    return {
      content: `I could not load Shreya's pinned repositories from GitHub right now${state.errorMessage ? ` (${state.errorMessage})` : ''}.\n\nYou can view them directly on GitHub: ${GITHUB_PROFILE_URL}`,
      followUps: ['Tell me about Shreya.', 'How can I contact her?'],
      sectionLink: { label: 'View Projects', href: '#projects' },
    };
  }

  if (state.projects.length === 0) {
    return {
      content: `There are currently no repositories pinned on ${GITHUB_PROFILE_URL}. Once repositories are pinned on GitHub, they will appear here and in the Projects section automatically.`,
      followUps: ['Tell me about Shreya.', 'What technologies does she use?'],
      sectionLink: { label: 'View Projects', href: '#projects' },
    };
  }

  return null;
}

/**
 * Deterministic portfolio knowledge engine used when no live backend AI
 * provider is configured. Uses only verified portfolio data and live
 * GitHub-pinned repositories.
 */
export function generateDeterministicNyraReply(
  rawQuery: string,
  history: readonly NyraMessage[] = [],
  pinnedState: PinnedProjectsContextState = { status: 'loading', projects: [] },
  matchedReadmeExcerpt?: string | null,
): DeterministicReply {
  const q = rawQuery.toLowerCase().trim();
  const hasPriorTurns = history.some((m) => m.role === 'user');
  const { projects } = pinnedState;

  // 1. Specific pinned project query
  const matchedProject = findMatchingPinnedProject(rawQuery, projects);
  if (matchedProject) {
    return formatPinnedProjectDetail(
      matchedProject,
      projects,
      matchedReadmeExcerpt,
    );
  }

  // 2. General projects / pinned repos query
  if (
    q.includes('project') ||
    q.includes('pinned') ||
    q.includes('built') ||
    q.includes('work') ||
    q.includes('strongest') ||
    q.includes('best')
  ) {
    const unavailable = formatProjectsStateFallback(pinnedState);
    if (unavailable) return unavailable;

    const listText = projects
      .map((p) => {
        const stack = p.languages.length > 0 ? p.languages.join(', ') : p.primaryLanguage;
        const parts = [
          `${p.number}. ${p.name}${p.primaryLanguage ? ` (${p.primaryLanguage})` : ''}`,
        ];
        if (p.description) parts.push(`   ${p.description}`);
        if (stack) parts.push(`   Tech: ${stack}`);
        parts.push(`   GitHub: ${p.url}`);
        if (p.homepageUrl) parts.push(`   Live Demo: ${p.homepageUrl}`);
        return parts.join('\n');
      })
      .join('\n\n');

    return {
      content: `Shreya currently has ${projects.length} pinned ${projects.length === 1 ? 'repository' : 'repositories'} on GitHub:\n\n${listText}`,
      followUps: buildProjectFollowUps(projects),
      sectionLink: { label: 'View Projects', href: '#projects' },
    };
  }

  // 3. Contact / hiring / collaboration queries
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
        'What are your pinned projects?',
        'What technologies does she use?',
      ],
      sectionLink: { label: 'Go to Contact', href: '#contact' },
    };
  }

  // 4. Internship / opportunities
  if (
    q.includes('intern') ||
    q.includes('opportunit') ||
    q.includes('job') ||
    q.includes('open to')
  ) {
    return {
      content:
        'Shreya is pursuing her B.Tech in Computer Science & Engineering (IoT) at NIET, Greater Noida (Expected Graduation: 2028), and welcomes conversations about interesting ideas, projects, and opportunities across Full-Stack Development and AI/ML.\n\nHead to the Contact section or reach out via GitHub: ' +
        CONTACT_CONFIG.githubUrl,
      followUps: [
        'What are your pinned projects?',
        'What is her experience with AI?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'Go to Contact', href: '#contact' },
    };
  }

  // 5. AI / ML / GenAI experience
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
        'Shreya explores AI through practical full-stack and machine learning builds.\n\nHer AI & GenAI stack includes Machine Learning, Deep Learning, NLP, Generative AI, LLMs, and RAG.',
      followUps: [
        'What are your pinned projects?',
        'What technologies does she use?',
      ],
      sectionLink: { label: 'Explore Skills', href: '#skills' },
    };
  }

  // 6. Technologies / Skills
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
        'Shreya works across the full stack and AI/ML:\n\n• Programming: Java, Python, JavaScript, SQL\n• Frontend: React, HTML, CSS, TypeScript\n• Backend: Spring Boot, FastAPI, REST APIs\n• Databases: MySQL, MongoDB\n• AI/ML: Machine Learning, NLP, Deep Learning, Generative AI, LLMs, RAG\n• Other: Git, GitHub, DSA, Problem Solving',
      followUps: [
        'What is her experience with AI?',
        'What are your pinned projects?',
      ],
      sectionLink: { label: 'Explore Skills', href: '#skills' },
    };
  }

  // 7. Education
  if (
    q.includes('educat') ||
    q.includes('college') ||
    q.includes('niet') ||
    q.includes('degree') ||
    q.includes('graduat') ||
    q.includes('study')
  ) {
    return {
      content: `Shreya is pursuing her ${EDUCATION.degree} at ${EDUCATION.institution} (${EDUCATION.yearLabel}, Expected Graduation: ${EDUCATION.expectedGraduation}).`,
      followUps: [
        'Tell me about Shreya.',
        'What are your pinned projects?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'View About Section', href: '#about' },
    };
  }

  // 8. About Shreya / Who is she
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
        'What are your pinned projects?',
        'What technologies does she use?',
        'How can I contact her?',
      ],
      sectionLink: { label: 'Read About Shreya', href: '#about' },
    };
  }

  // 9. Out-of-scope / Fallback redirect
  return {
    content:
      "I'm specialized in Shreya Gupta's portfolio — her pinned GitHub projects, technical stack, education, and how to connect with her.",
    followUps: buildSuggestedQuestions(projects).slice(0, 4),
  };
}
