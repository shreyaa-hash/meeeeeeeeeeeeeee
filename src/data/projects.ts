export type ProjectCategory = 'ai-ml' | 'web' | 'iot-analytics';

export type ProjectLayoutVariant =
  | 'featured-split'
  | 'reverse-split'
  | 'editorial-wide';

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  layoutVariant: ProjectLayoutVariant;
  liveDemoUrl?: string;
  backendUrl?: string;
  githubUrl?: string;
  backendGithubUrl?: string;
  githubIsPrivate?: boolean;
  screenshotPath?: string;
  imageAlt: string;
  screenshotPlaceholderLabel: string;
}

export const PROJECT_FILTERS: ReadonlyArray<{
  id: 'all' | ProjectCategory;
  label: string;
}> = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'web', label: 'Web Platforms' },
  { id: 'iot-analytics', label: 'IoT & Analytics' },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'pptato',
    number: '01',
    slug: 'pptato',
    title: 'PPTato',
    category: 'ai-ml',
    categoryLabel: 'AI Presentation Platform',
    description:
      'An AI-powered presentation creation platform designed to transform ideas into polished presentations.',
    tags: ['AI Generation', 'Presentation Builder', 'Full-Stack Web'],
    layoutVariant: 'featured-split',
    liveDemoUrl: 'https://pp-tato.vercel.app/',
    backendUrl: 'https://pptato.onrender.com/',
    githubUrl: 'https://github.com/shreyaa-hash/PPTato-',
    screenshotPath: '/projects/pptato.webp',
    imageAlt:
      'PPTato AI presentation dashboard and slide-generation interface preview',
    screenshotPlaceholderLabel: '/public/projects/pptato.webp',
  },
  {
    id: 'oopsie-ai',
    number: '02',
    slug: 'oopsie-ai',
    title: 'Oopsie AI',
    category: 'ai-ml',
    categoryLabel: 'AI Video Creation',
    description:
      'An AI-powered video creation platform focused on transforming creative prompts into videos.',
    tags: ['Generative AI', 'Prompt-to-Video', 'Creative Workflow'],
    layoutVariant: 'reverse-split',
    // Repository https://github.com/shreyaa-hash/oopsie is PRIVATE; live demo not yet confirmed.
    githubIsPrivate: true,
    imageAlt: 'Oopsie AI prompt-to-video creation interface preview',
    screenshotPlaceholderLabel: '/public/projects/oopsie.webp',
  },
  {
    id: 'smart-inventory',
    number: '03',
    slug: 'smart-inventory-analytics',
    title: 'Smart Inventory & Supply Chain Analytics',
    category: 'iot-analytics',
    categoryLabel: 'Data & Supply Chain',
    description:
      'An inventory and supply chain analytics project focused on data-driven inventory management and business insights.',
    tags: ['Supply Chain', 'Inventory Analytics', 'Business Insights'],
    layoutVariant: 'editorial-wide',
    githubUrl:
      'https://github.com/shreyaa-hash/SMART-INVENTORY-SUPPLY-CHAIN-ANALYTICS-PLATFORM',
    backendGithubUrl: 'https://github.com/shreyaa-hash/smart-inventory-backend',
    imageAlt:
      'Smart Inventory & Supply Chain Analytics dashboard and charts preview',
    screenshotPlaceholderLabel: '/public/projects/smart-inventory.webp',
  },
  {
    id: 'mental-health-prediction',
    number: '04',
    slug: 'mental-health-score-prediction',
    title: 'Mental Health Score Prediction',
    category: 'ai-ml',
    categoryLabel: 'Machine Learning',
    description:
      'A machine learning project that predicts mental health scores using data-driven analysis.',
    tags: ['Machine Learning', 'Predictive Modeling', 'Data Analysis'],
    layoutVariant: 'featured-split',
    githubUrl: 'https://github.com/shreyaa-hash/mental_health_scoreprediction',
    imageAlt:
      'Mental Health Score Prediction application interface and model output preview',
    screenshotPlaceholderLabel: '/public/projects/mental-health-prediction.webp',
  },
  {
    id: 'smart-campus-parking',
    number: '05',
    slug: 'smart-campus-parking',
    title: 'Smart Campus Parking',
    category: 'iot-analytics',
    categoryLabel: 'IoT & Smart Campus',
    description: 'An IoT-based smart campus parking solution.',
    tags: ['IoT Systems', 'Smart Campus', 'Live Deployment'],
    layoutVariant: 'reverse-split',
    liveDemoUrl: 'https://hsrp-smart-parking-demo.onrender.com/',
    githubUrl: 'https://github.com/shreyaa-hash/hsrp-smart-campus-parking',
    screenshotPath: '/projects/smart-campus-parking.webp',
    imageAlt:
      'Smart Campus Parking IoT dashboard and live parking status preview',
    screenshotPlaceholderLabel: '/public/projects/smart-campus-parking.webp',
  },
  {
    id: 'github-clone',
    number: '06',
    slug: 'github-clone',
    title: 'GitHub Clone',
    category: 'web',
    categoryLabel: 'Web Application & AI',
    description:
      'A GitHub-inspired web application with repository browsing and AI-assisted functionality.',
    tags: ['Repository Browsing', 'AI-Assisted', 'Web Application'],
    layoutVariant: 'editorial-wide',
    liveDemoUrl: 'https://github-clone-frontend-iota.vercel.app/',
    // Public candidate github-clone could not be verified as matching this deployment;
    // github-clone-frontend is PRIVATE.
    githubIsPrivate: true,
    screenshotPath: '/projects/github-clone.webp',
    imageAlt:
      'GitHub Clone deployed repository browsing and AI-assisted interface preview',
    screenshotPlaceholderLabel: '/public/projects/github-clone.webp',
  },
];
