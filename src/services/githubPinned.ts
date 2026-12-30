export type ProjectLayoutVariant =
  | 'featured-split'
  | 'reverse-split'
  | 'editorial-wide';

export interface PinnedProject {
  id: string;
  number: string;
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  primaryLanguage: string | null;
  languages: string[];
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string | null;
  layoutVariant: ProjectLayoutVariant;
}

export const GITHUB_PROFILE_USERNAME = 'shreyaa-hash';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_PROFILE_USERNAME}`;

interface RawPinnedRepository {
  id: string;
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  primaryLanguage: string | null;
  languages: string[];
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string | null;
}

interface RawPinnedApiResponse {
  username?: string;
  fetchedAt?: string;
  source?: string;
  repositories?: RawPinnedRepository[];
  error?: string;
}

/**
 * Verified local fallback list containing ONLY repositories currently pinned on
 * https://github.com/shreyaa-hash. Used when the live GitHub/API endpoint is
 * temporarily unreachable, times out, or returns an unexpected response.
 */
const VERIFIED_PINNED_FALLBACK: readonly RawPinnedRepository[] = [
  {
    id: '1311970110',
    name: 'github-clone',
    description: null,
    url: 'https://github.com/shreyaa-hash/github-clone',
    homepageUrl: null,
    primaryLanguage: 'JavaScript',
    languages: ['JavaScript'],
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: null,
  },
  {
    id: '1459968983',
    name: 'hsrp-smart-campus-parking',
    description: null,
    url: 'https://github.com/shreyaa-hash/hsrp-smart-campus-parking',
    homepageUrl: null,
    primaryLanguage: 'Python',
    languages: ['Python', 'HTML', 'Batchfile'],
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: null,
  },
  {
    id: '1428334366',
    name: 'mental_health_scoreprediction',
    description: null,
    url: 'https://github.com/shreyaa-hash/mental_health_scoreprediction',
    homepageUrl: null,
    primaryLanguage: 'Jupyter Notebook',
    languages: ['Jupyter Notebook', 'HTML', 'CSS', 'JavaScript', 'Python'],
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: null,
  },
  {
    id: '1498279841',
    name: 'PPTato-',
    description: null,
    url: 'https://github.com/shreyaa-hash/PPTato-',
    homepageUrl: 'https://pp-tato.vercel.app/',
    primaryLanguage: 'Python',
    languages: ['Python', 'TypeScript', 'CSS', 'HTML'],
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: null,
  },
  {
    id: '1517134844',
    name: 'portfolioo',
    description: null,
    url: 'https://github.com/shreyaa-hash/portfolioo',
    homepageUrl: 'https://meeeeeeeeeeeeeee.vercel.app/',
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript', 'CSS', 'HTML'],
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: null,
  },
];

const CACHE_KEY = 'rn_github_pinned_v1';
const CLIENT_CACHE_TTL_MS = 60_000;
const FETCH_TIMEOUT_MS = 8_000;

let inFlightRequest: Promise<PinnedProject[]> | null = null;

function getLayoutVariant(index: number): ProjectLayoutVariant {
  const cycle = index % 3;
  if (cycle === 0) return 'featured-split';
  if (cycle === 1) return 'reverse-split';
  return 'editorial-wide';
}

function isValidHttpUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizeRepositories(
  repos: readonly RawPinnedRepository[],
): PinnedProject[] {
  return repos.map((repo, index) => ({
    id: repo.id || repo.name,
    number: String(index + 1).padStart(2, '0'),
    name: repo.name,
    description: repo.description?.trim() || null,
    url: repo.url,
    homepageUrl: isValidHttpUrl(repo.homepageUrl) ? repo.homepageUrl.trim() : null,
    primaryLanguage: repo.primaryLanguage || repo.languages?.[0] || null,
    languages: Array.isArray(repo.languages) ? repo.languages : [],
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    stars: typeof repo.stars === 'number' ? repo.stars : 0,
    forks: typeof repo.forks === 'number' ? repo.forks : 0,
    updatedAt: repo.updatedAt || null,
    layoutVariant: getLayoutVariant(index),
  }));
}

function readCachedProjects(): PinnedProject[] | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      expiresAt?: number;
      projects?: PinnedProject[];
    };
    if (
      typeof parsed.expiresAt === 'number' &&
      parsed.expiresAt > Date.now() &&
      Array.isArray(parsed.projects)
    ) {
      return parsed.projects;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCachedProjects(projects: PinnedProject[]): void {
  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
        projects,
      }),
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export async function fetchPinnedProjects(options?: {
  forceRefresh?: boolean;
}): Promise<PinnedProject[]> {
  const forceRefresh = options?.forceRefresh ?? false;

  if (!forceRefresh) {
    const cached = readCachedProjects();
    if (cached) return cached;
  }

  if (inFlightRequest && !forceRefresh) {
    return inFlightRequest;
  }

  const endpoint = forceRefresh
    ? '/api/github-pinned?refresh=1'
    : '/api/github-pinned';

  const request = (async (): Promise<PinnedProject[]> => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error(`Pinned API unavailable (${response.status})`);
      }

      const data = (await response.json()) as RawPinnedApiResponse;
      if (!data || !Array.isArray(data.repositories)) {
        throw new Error(data?.error || 'Malformed pinned repositories payload');
      }

      const normalized = normalizeRepositories(data.repositories);
      writeCachedProjects(normalized);
      return normalized;
    } catch {
      return normalizeRepositories(VERIFIED_PINNED_FALLBACK);
    } finally {
      window.clearTimeout(timeoutId);
    }
  })();

  inFlightRequest = request;
  try {
    return await request;
  } finally {
    if (inFlightRequest === request) {
      inFlightRequest = null;
    }
  }
}

const readmeClientCache = new Map<string, string | null>();

export async function fetchPinnedProjectReadme(
  repoName: string,
): Promise<string | null> {
  const key = repoName.trim().toLowerCase();
  if (readmeClientCache.has(key)) {
    return readmeClientCache.get(key) ?? null;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(
      `/api/github-pinned?readme=${encodeURIComponent(repoName)}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      },
    );
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || !contentType.includes('application/json')) {
      return null;
    }
    const data = (await response.json()) as { readmeExcerpt?: string | null };
    const excerpt =
      typeof data.readmeExcerpt === 'string' && data.readmeExcerpt.trim()
        ? data.readmeExcerpt.trim()
        : null;
    readmeClientCache.set(key, excerpt);
    return excerpt;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
