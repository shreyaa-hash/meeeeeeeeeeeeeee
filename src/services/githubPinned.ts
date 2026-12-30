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
  username: string;
  fetchedAt: string;
  source: string;
  repositories: RawPinnedRepository[];
  error?: string;
}

const CACHE_KEY = 'rn_github_pinned_v1';
const CLIENT_CACHE_TTL_MS = 60_000;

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

function normalizeRepositories(repos: RawPinnedRepository[]): PinnedProject[] {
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

  const request = (async () => {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const data = (await response.json()) as RawPinnedApiResponse;
    if (!response.ok) {
      throw new Error(data.error || 'Failed to load pinned GitHub repositories.');
    }

    const normalized = normalizeRepositories(data.repositories ?? []);
    writeCachedProjects(normalized);
    return normalized;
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

  try {
    const response = await fetch(
      `/api/github-pinned?readme=${encodeURIComponent(repoName)}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      },
    );
    if (!response.ok) {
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
  }
}
