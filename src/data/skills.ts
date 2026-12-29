export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'ai-ml'
  | 'gen-ai'
  | 'tools';

export type SkillLogoKey =
  | 'java'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'sql'
  | 'html5'
  | 'css3'
  | 'react'
  | 'tailwind'
  | 'vite'
  | 'fastapi'
  | 'flask'
  | 'spring-boot'
  | 'rest-api'
  | 'jwt'
  | 'mysql'
  | 'mongodb'
  | 'mongodb-atlas'
  | 'ml'
  | 'dl'
  | 'nlp'
  | 'cv'
  | 'opencv'
  | 'ocr'
  | 'llm'
  | 'rag'
  | 'gen-ai'
  | 'ollama'
  | 'ai-integration'
  | 'git'
  | 'github'
  | 'vscode'
  | 'postman'
  | 'vercel'
  | 'render'
  | 'ffmpeg'
  | 'iot'
  | 'raspberry-pi'
  | 'data-analytics';

export interface SkillNode {
  id: string;
  name: string;
  shortLabel?: string;
  categoryLabel: string;
  categories: Exclude<SkillCategoryId, 'all'>[];
  logo: SkillLogoKey;
  importance: 'lg' | 'md' | 'sm';
  depth: 'front' | 'mid' | 'back';
  /** Percentage coordinates (0-100) within the desktop/tablet universe stage */
  x: number;
  y: number;
  /** Subtle float animation variant index */
  floatVariant: 0 | 1 | 2 | 3;
  summary: string;
  connections: string[];
}

export interface StrengthItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const SKILL_CATEGORIES: ReadonlyArray<{
  id: SkillCategoryId;
  label: string;
}> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'gen-ai', label: 'Generative AI' },
  { id: 'tools', label: 'Tools' },
];

export const SKILLS: readonly SkillNode[] = [
  // Core Anchors (Inner & Mid-Inner Orbital Cluster)
  {
    id: 'python',
    name: 'Python',
    categoryLabel: 'Programming Languages · Backend · AI/ML',
    categories: ['languages', 'backend', 'ai-ml'],
    logo: 'python',
    importance: 'lg',
    depth: 'front',
    x: 50,
    y: 48,
    floatVariant: 0,
    summary:
      'Primary language for AI/ML pipelines, backend services, and rapid prototyping.',
    connections: ['fastapi', 'flask', 'ml', 'opencv', 'llm'],
  },
  {
    id: 'react',
    name: 'React',
    categoryLabel: 'Frontend Development',
    categories: ['frontend'],
    logo: 'react',
    importance: 'lg',
    depth: 'front',
    x: 33,
    y: 36,
    floatVariant: 1,
    summary:
      'Component-driven UI library used to build interactive web applications.',
    connections: ['typescript', 'javascript', 'vite', 'tailwind'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    categoryLabel: 'Programming Languages',
    categories: ['languages', 'frontend'],
    logo: 'typescript',
    importance: 'lg',
    depth: 'front',
    x: 24,
    y: 50,
    floatVariant: 2,
    summary:
      'Typed JavaScript superset for maintainable, scalable frontend architecture.',
    connections: ['react', 'javascript', 'vite'],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    categoryLabel: 'Backend Development',
    categories: ['backend'],
    logo: 'fastapi',
    importance: 'lg',
    depth: 'front',
    x: 64,
    y: 34,
    floatVariant: 3,
    summary:
      'High-performance Python framework for typed REST APIs and AI backends.',
    connections: ['python', 'rest-api', 'jwt', 'ai-integration'],
  },
  {
    id: 'llm',
    name: 'Large Language Models (LLMs)',
    shortLabel: 'LLMs',
    categoryLabel: 'Generative AI',
    categories: ['gen-ai'],
    logo: 'llm',
    importance: 'lg',
    depth: 'front',
    x: 67,
    y: 56,
    floatVariant: 1,
    summary:
      'Foundation models powering conversational interfaces, generation, and reasoning.',
    connections: ['python', 'rag', 'gen-ai', 'ollama', 'ai-integration'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    shortLabel: 'ML',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'ml',
    importance: 'lg',
    depth: 'front',
    x: 42,
    y: 66,
    floatVariant: 2,
    summary:
      'Predictive modeling, feature analysis, and supervised learning workflows.',
    connections: ['python', 'dl', 'data-analytics', 'nlp'],
  },
  {
    id: 'java',
    name: 'Java',
    categoryLabel: 'Programming Languages',
    categories: ['languages'],
    logo: 'java',
    importance: 'lg',
    depth: 'mid',
    x: 37,
    y: 22,
    floatVariant: 0,
    summary:
      'Object-oriented language used for DSA practice and Spring Boot backends.',
    connections: ['spring-boot', 'sql'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    categoryLabel: 'Databases',
    categories: ['database'],
    logo: 'mongodb',
    importance: 'lg',
    depth: 'mid',
    x: 56,
    y: 74,
    floatVariant: 3,
    summary:
      'Document-oriented NoSQL database for flexible application data models.',
    connections: ['mongodb-atlas', 'fastapi', 'rest-api'],
  },

  // Mid Orbital Ring
  {
    id: 'javascript',
    name: 'JavaScript',
    categoryLabel: 'Programming Languages',
    categories: ['languages', 'frontend'],
    logo: 'javascript',
    importance: 'md',
    depth: 'mid',
    x: 19,
    y: 32,
    floatVariant: 2,
    summary: 'Core scripting language for interactive web behavior and logic.',
    connections: ['react', 'typescript', 'html5', 'css3'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    shortLabel: 'Tailwind',
    categoryLabel: 'Frontend Development',
    categories: ['frontend'],
    logo: 'tailwind',
    importance: 'md',
    depth: 'mid',
    x: 15,
    y: 60,
    floatVariant: 0,
    summary:
      'Utility-first CSS framework for rapid, consistent responsive styling.',
    connections: ['react', 'css3', 'vite'],
  },
  {
    id: 'vite',
    name: 'Vite',
    categoryLabel: 'Frontend Development',
    categories: ['frontend', 'tools'],
    logo: 'vite',
    importance: 'md',
    depth: 'mid',
    x: 27,
    y: 70,
    floatVariant: 1,
    summary: 'Fast modern frontend build tool and development server.',
    connections: ['react', 'typescript', 'tailwind'],
  },
  {
    id: 'html5',
    name: 'HTML5',
    categoryLabel: 'Frontend Development',
    categories: ['frontend'],
    logo: 'html5',
    importance: 'sm',
    depth: 'back',
    x: 10,
    y: 44,
    floatVariant: 3,
    summary: 'Semantic document structure and accessible web markup.',
    connections: ['css3', 'javascript'],
  },
  {
    id: 'css3',
    name: 'CSS3',
    categoryLabel: 'Frontend Development',
    categories: ['frontend'],
    logo: 'css3',
    importance: 'sm',
    depth: 'back',
    x: 12,
    y: 74,
    floatVariant: 1,
    summary: 'Modern layout, custom properties, animations, and responsive design.',
    connections: ['html5', 'tailwind', 'javascript'],
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    categoryLabel: 'Backend Development',
    categories: ['backend'],
    logo: 'spring-boot',
    importance: 'md',
    depth: 'mid',
    x: 52,
    y: 17,
    floatVariant: 2,
    summary: 'Java-based framework for structured backend services and APIs.',
    connections: ['java', 'rest-api', 'mysql'],
  },
  {
    id: 'flask',
    name: 'Flask',
    categoryLabel: 'Backend Development',
    categories: ['backend'],
    logo: 'flask',
    importance: 'md',
    depth: 'mid',
    x: 75,
    y: 26,
    floatVariant: 0,
    summary: 'Lightweight Python micro-framework for APIs and ML model serving.',
    connections: ['python', 'rest-api'],
  },
  {
    id: 'rest-api',
    name: 'REST APIs',
    categoryLabel: 'Backend Development',
    categories: ['backend'],
    logo: 'rest-api',
    importance: 'md',
    depth: 'mid',
    x: 77,
    y: 42,
    floatVariant: 3,
    summary: 'Structured HTTP service contracts connecting clients and backends.',
    connections: ['fastapi', 'flask', 'spring-boot', 'jwt', 'postman'],
  },
  {
    id: 'jwt',
    name: 'JWT Authentication',
    shortLabel: 'JWT Auth',
    categoryLabel: 'Backend Development',
    categories: ['backend'],
    logo: 'jwt',
    importance: 'sm',
    depth: 'back',
    x: 86,
    y: 33,
    floatVariant: 1,
    summary: 'Stateless token-based authentication and route protection.',
    connections: ['fastapi', 'rest-api'],
  },
  {
    id: 'sql',
    name: 'SQL',
    categoryLabel: 'Programming Languages · Databases',
    categories: ['languages', 'database'],
    logo: 'sql',
    importance: 'md',
    depth: 'mid',
    x: 65,
    y: 18,
    floatVariant: 1,
    summary: 'Relational querying, schema design, and data aggregation.',
    connections: ['mysql', 'java', 'data-analytics'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    categoryLabel: 'Databases',
    categories: ['database'],
    logo: 'mysql',
    importance: 'md',
    depth: 'back',
    x: 78,
    y: 14,
    floatVariant: 2,
    summary: 'Relational database system for structured transactional data.',
    connections: ['sql', 'spring-boot'],
  },
  {
    id: 'mongodb-atlas',
    name: 'MongoDB Atlas',
    shortLabel: 'Atlas',
    categoryLabel: 'Databases',
    categories: ['database'],
    logo: 'mongodb-atlas',
    importance: 'sm',
    depth: 'back',
    x: 68,
    y: 84,
    floatVariant: 0,
    summary: 'Managed cloud database hosting for MongoDB deployments.',
    connections: ['mongodb', 'render'],
  },

  // AI / ML & Generative AI Constellation
  {
    id: 'dl',
    name: 'Deep Learning',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'dl',
    importance: 'md',
    depth: 'mid',
    x: 34,
    y: 82,
    floatVariant: 3,
    summary: 'Neural network architectures for complex pattern recognition.',
    connections: ['ml', 'cv', 'nlp'],
  },
  {
    id: 'nlp',
    name: 'Natural Language Processing',
    shortLabel: 'NLP',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'nlp',
    importance: 'md',
    depth: 'mid',
    x: 52,
    y: 88,
    floatVariant: 1,
    summary: 'Text processing, semantic understanding, and language workflows.',
    connections: ['ml', 'llm', 'rag'],
  },
  {
    id: 'cv',
    name: 'Computer Vision',
    shortLabel: 'Vision',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'cv',
    importance: 'md',
    depth: 'mid',
    x: 24,
    y: 84,
    floatVariant: 2,
    summary: 'Visual understanding, image analysis, and spatial detection.',
    connections: ['opencv', 'ocr', 'dl'],
  },
  {
    id: 'opencv',
    name: 'OpenCV',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'opencv',
    importance: 'md',
    depth: 'back',
    x: 15,
    y: 88,
    floatVariant: 0,
    summary: 'Real-time image processing and computer vision utilities.',
    connections: ['python', 'cv', 'ocr'],
  },
  {
    id: 'ocr',
    name: 'OCR',
    categoryLabel: 'AI / Machine Learning',
    categories: ['ai-ml'],
    logo: 'ocr',
    importance: 'sm',
    depth: 'back',
    x: 38,
    y: 92,
    floatVariant: 1,
    summary: 'Optical character recognition for extracting text from images.',
    connections: ['cv', 'opencv'],
  },
  {
    id: 'rag',
    name: 'Retrieval-Augmented Generation (RAG)',
    shortLabel: 'RAG',
    categoryLabel: 'Generative AI',
    categories: ['gen-ai'],
    logo: 'rag',
    importance: 'md',
    depth: 'mid',
    x: 78,
    y: 66,
    floatVariant: 2,
    summary:
      'Grounding LLM responses with retrieved domain context and documents.',
    connections: ['llm', 'gen-ai', 'nlp'],
  },
  {
    id: 'gen-ai',
    name: 'Generative AI',
    shortLabel: 'Gen AI',
    categoryLabel: 'Generative AI',
    categories: ['gen-ai'],
    logo: 'gen-ai',
    importance: 'md',
    depth: 'mid',
    x: 86,
    y: 54,
    floatVariant: 0,
    summary:
      'Building creative and assistive AI workflows for text, slides, and video.',
    connections: ['llm', 'rag', 'ai-integration'],
  },
  {
    id: 'ollama',
    name: 'Ollama',
    categoryLabel: 'Generative AI',
    categories: ['gen-ai'],
    logo: 'ollama',
    importance: 'md',
    depth: 'back',
    x: 89,
    y: 72,
    floatVariant: 3,
    summary: 'Running and testing open-weight language models locally.',
    connections: ['llm', 'gen-ai'],
  },
  {
    id: 'ai-integration',
    name: 'AI Integration',
    categoryLabel: 'Generative AI',
    categories: ['gen-ai'],
    logo: 'ai-integration',
    importance: 'md',
    depth: 'mid',
    x: 69,
    y: 72,
    floatVariant: 1,
    summary:
      'Embedding model inference and prompt pipelines into full-stack apps.',
    connections: ['llm', 'fastapi', 'gen-ai'],
  },

  // Tools, Platforms & Additional Technologies (Outer Ring)
  {
    id: 'git',
    name: 'Git',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'git',
    importance: 'md',
    depth: 'mid',
    x: 24,
    y: 16,
    floatVariant: 1,
    summary: 'Version control, branching, and collaborative code workflows.',
    connections: ['github', 'vscode'],
  },
  {
    id: 'github',
    name: 'GitHub',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'github',
    importance: 'md',
    depth: 'mid',
    x: 13,
    y: 22,
    floatVariant: 3,
    summary: 'Repository hosting, pull requests, and project collaboration.',
    connections: ['git', 'vercel'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'vscode',
    importance: 'sm',
    depth: 'back',
    x: 8,
    y: 32,
    floatVariant: 0,
    summary: 'Primary code editor for full-stack and Python development.',
    connections: ['git', 'typescript'],
  },
  {
    id: 'postman',
    name: 'Postman',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'postman',
    importance: 'sm',
    depth: 'back',
    x: 91,
    y: 44,
    floatVariant: 2,
    summary: 'API endpoint testing, request inspection, and debugging.',
    connections: ['rest-api', 'fastapi'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'vercel',
    importance: 'sm',
    depth: 'back',
    x: 16,
    y: 11,
    floatVariant: 2,
    summary: 'Frontend deployment platform used for live portfolio and web apps.',
    connections: ['react', 'vite', 'github'],
  },
  {
    id: 'render',
    name: 'Render',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'render',
    importance: 'sm',
    depth: 'back',
    x: 84,
    y: 21,
    floatVariant: 0,
    summary: 'Cloud hosting for backend APIs and live IoT/web demos.',
    connections: ['fastapi', 'mongodb-atlas'],
  },
  {
    id: 'ffmpeg',
    name: 'FFmpeg',
    categoryLabel: 'Tools & Platforms',
    categories: ['tools'],
    logo: 'ffmpeg',
    importance: 'sm',
    depth: 'back',
    x: 83,
    y: 84,
    floatVariant: 1,
    summary: 'Command-line media processing for audio and video pipelines.',
    connections: ['gen-ai', 'python'],
  },
  {
    id: 'iot',
    name: 'IoT',
    categoryLabel: 'Additional Technologies',
    categories: ['tools'],
    logo: 'iot',
    importance: 'md',
    depth: 'back',
    x: 44,
    y: 10,
    floatVariant: 3,
    summary: 'Connected sensor systems powering smart campus solutions.',
    connections: ['raspberry-pi', 'render'],
  },
  {
    id: 'raspberry-pi',
    name: 'Raspberry Pi',
    categoryLabel: 'Additional Technologies',
    categories: ['tools'],
    logo: 'raspberry-pi',
    importance: 'sm',
    depth: 'back',
    x: 34,
    y: 10,
    floatVariant: 1,
    summary: 'Edge hardware platform for IoT prototyping and sensor integration.',
    connections: ['iot', 'python'],
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    categoryLabel: 'Additional Technologies · AI/ML',
    categories: ['ai-ml'],
    logo: 'data-analytics',
    importance: 'md',
    depth: 'back',
    x: 56,
    y: 62,
    floatVariant: 0,
    summary:
      'Transforming operational and inventory datasets into actionable insights.',
    connections: ['ml', 'sql', 'python'],
  },
];

export const BEYOND_THE_CODE: readonly StrengthItem[] = [
  {
    id: 'problem-solving',
    index: '01',
    title: 'Problem Solving',
    description: 'Breaking complex problems into clear, efficient solutions.',
  },
  {
    id: 'dsa-algorithms',
    index: '02',
    title: 'DSA & Algorithms',
    description: 'Strengthening logical thinking through consistent practice.',
  },
  {
    id: 'continuous-learning',
    index: '03',
    title: 'Continuous Learning',
    description:
      'Exploring emerging technologies and building practical projects.',
  },
];
