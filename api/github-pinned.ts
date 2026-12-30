/**
 * Serverless endpoint for fetching ONLY pinned GitHub repositories for shreyaa-hash.
 *
 * Strategy:
 * 1. If server-side GITHUB_TOKEN is configured, query GitHub GraphQL API directly
 *    (user.pinnedItems) — the official API for pinned repositories.
 * 2. Otherwise, parse pinned repository slugs from the public GitHub profile page
 *    and enrich each pinned repository via the GitHub REST API (/repos & /languages).
 * 3. Cache responses in-memory (60s TTL) and via HTTP Cache-Control headers for
 *    Vercel Edge CDN efficiency, while reflecting pin/unpin changes promptly.
 *
 * Security:
 * - Never expose GITHUB_TOKEN in frontend code or VITE_* variables.
 */

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'shreyaa-hash';
const CACHE_TTL_MS = 60_000;
const REQUEST_TIMEOUT_MS = 8_000;

export interface PinnedRepository {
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

interface PinnedApiPayload {
  username: string;
  fetchedAt: string;
  source: 'graphql' | 'rest' | 'html-fallback';
  repositories: PinnedRepository[];
}

interface CacheEntry {
  expiresAt: number;
  payload: PinnedApiPayload;
}

let memoryCache: CacheEntry | null = null;
const readmeCache = new Map<string, { expiresAt: number; excerpt: string | null }>();

function extractReadmeExcerpt(markdown: string): string | null {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`~>-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plain) return null;
  return plain.length > 320 ? `${plain.slice(0, 317).trim()}...` : plain;
}

async function fetchRepoReadmeExcerpt(
  username: string,
  repoName: string,
  token?: string,
): Promise<string | null> {
  const key = repoName.toLowerCase();
  const cached = readmeCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.excerpt;
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.raw+json',
    'User-Agent': 'shreya-portfolio',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetchWithTimeout(
      `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`,
      { headers },
    );
    if (!res.ok) {
      readmeCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, excerpt: null });
      return null;
    }
    const raw = await res.text();
    const excerpt = extractReadmeExcerpt(raw);
    readmeCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, excerpt });
    return excerpt;
  } catch {
    return null;
  }
}

function sanitizeDeploymentUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPinnedViaGraphQL(
  username: string,
  token: string,
): Promise<PinnedRepository[]> {
  const query = `
    query PinnedRepositories($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              id
              name
              description
              url
              homepageUrl
              primaryLanguage {
                name
              }
              languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
                nodes {
                  name
                }
              }
              repositoryTopics(first: 6) {
                nodes {
                  topic {
                    name
                  }
                }
              }
              stargazerCount
              forkCount
              updatedAt
            }
          }
        }
      }
    }
  `;

  const response = await fetchWithTimeout('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'shreya-portfolio',
    },
    body: JSON.stringify({
      query,
      variables: { login: username },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL error: ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: {
      user?: {
        pinnedItems?: {
          nodes?: Array<{
            id?: string;
            name?: string;
            description?: string | null;
            url?: string;
            homepageUrl?: string | null;
            primaryLanguage?: { name?: string } | null;
            languages?: { nodes?: Array<{ name?: string }> };
            repositoryTopics?: { nodes?: Array<{ topic?: { name?: string } }> };
            stargazerCount?: number;
            forkCount?: number;
            updatedAt?: string;
          } | null>;
        };
      } | null;
    };
    errors?: Array<{ message?: string }>;
  };

  if (json.errors?.length && !json.data?.user) {
    throw new Error(json.errors[0]?.message || 'GitHub GraphQL query failed');
  }

  const nodes = json.data?.user?.pinnedItems?.nodes ?? [];
  return nodes
    .filter((node): node is NonNullable<typeof node> => Boolean(node && node.name && node.url))
    .map((node) => {
      const langs = (node.languages?.nodes ?? [])
        .map((l) => l.name)
        .filter((name): name is string => Boolean(name));
      const primary = node.primaryLanguage?.name ?? langs[0] ?? null;
      const mergedLangs =
        primary && !langs.includes(primary) ? [primary, ...langs] : langs;

      return {
        id: node.id || node.name!,
        name: node.name!,
        description: node.description?.trim() || null,
        url: node.url!,
        homepageUrl: sanitizeDeploymentUrl(node.homepageUrl),
        primaryLanguage: primary,
        languages: mergedLangs,
        topics: (node.repositoryTopics?.nodes ?? [])
          .map((t) => t.topic?.name)
          .filter((name): name is string => Boolean(name)),
        stars: typeof node.stargazerCount === 'number' ? node.stargazerCount : 0,
        forks: typeof node.forkCount === 'number' ? node.forkCount : 0,
        updatedAt: node.updatedAt || null,
      };
    });
}

interface ParsedPinnedHtmlItem {
  slug: string;
  description: string | null;
  primaryLanguage: string | null;
}

function parsePinnedReposFromHtml(
  html: string,
  username: string,
): ParsedPinnedHtmlItem[] {
  const itemMatches = html.match(
    /<li[^>]*class="[^"]*pinned-item-list-item[^"]*"[\s\S]*?<\/li>/gi,
  );
  if (!itemMatches) return [];

  const escapedUser = username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const linkRegex = new RegExp(
    `href="/${escapedUser}/([^"/?#]+)"`,
    'i',
  );

  const items: ParsedPinnedHtmlItem[] = [];
  const seen = new Set<string>();

  for (const block of itemMatches) {
    const linkMatch = block.match(linkRegex);
    if (!linkMatch?.[1]) continue;

    const slug = decodeURIComponent(linkMatch[1].trim());
    if (!slug || seen.has(slug.toLowerCase())) continue;
    seen.add(slug.toLowerCase());

    const descMatch = block.match(
      /<p[^>]*class="[^"]*pinned-item-desc[^"]*"[^>]*>([\s\S]*?)<\/p>/i,
    );
    const langMatch = block.match(
      /<span[^>]*itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\/span>/i,
    );

    const description = descMatch?.[1]
      ? decodeHtmlEntities(descMatch[1]) || null
      : null;
    const primaryLanguage = langMatch?.[1]
      ? decodeHtmlEntities(langMatch[1]) || null
      : null;

    items.push({ slug, description, primaryLanguage });
    if (items.length >= 6) break;
  }

  return items;
}

async function fetchPinnedViaProfileAndRest(
  username: string,
): Promise<{ repositories: PinnedRepository[]; source: 'rest' | 'html-fallback' }> {
  const profileResponse = await fetchWithTimeout(
    `https://github.com/${encodeURIComponent(username)}`,
    {
      headers: {
        Accept: 'text/html',
        'User-Agent': 'shreya-portfolio',
      },
    },
  );

  if (!profileResponse.ok) {
    throw new Error(`GitHub profile fetch failed: ${profileResponse.status}`);
  }

  const html = await profileResponse.text();
  const pinnedItems = parsePinnedReposFromHtml(html, username);

  if (pinnedItems.length === 0) {
    return { repositories: [], source: 'rest' };
  }

  let usedHtmlFallback = false;

  const repositories = await Promise.all(
    pinnedItems.map(async (item): Promise<PinnedRepository> => {
      const repoApiUrl = `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(item.slug)}`;
      const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'shreya-portfolio',
      };

      try {
        const [repoRes, langsRes] = await Promise.all([
          fetchWithTimeout(repoApiUrl, { headers }),
          fetchWithTimeout(`${repoApiUrl}/languages`, { headers }),
        ]);

        if (!repoRes.ok) {
          throw new Error(`REST repo status ${repoRes.status}`);
        }

        const repoJson = (await repoRes.json()) as {
          id?: number;
          name?: string;
          description?: string | null;
          html_url?: string;
          homepage?: string | null;
          language?: string | null;
          topics?: string[];
          stargazers_count?: number;
          forks_count?: number;
          updated_at?: string;
        };

        let languages: string[] = [];
        if (langsRes.ok) {
          const langsJson = (await langsRes.json()) as Record<string, number>;
          languages = Object.entries(langsJson)
            .sort((a, b) => b[1] - a[1])
            .map(([lang]) => lang)
            .slice(0, 6);
        }

        const primary = repoJson.language || languages[0] || item.primaryLanguage || null;
        if (primary && !languages.includes(primary)) {
          languages = [primary, ...languages];
        }

        return {
          id: String(repoJson.id ?? item.slug),
          name: repoJson.name || item.slug,
          description: repoJson.description?.trim() || item.description,
          url:
            repoJson.html_url ||
            `https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(item.slug)}`,
          homepageUrl: sanitizeDeploymentUrl(repoJson.homepage),
          primaryLanguage: primary,
          languages,
          topics: Array.isArray(repoJson.topics) ? repoJson.topics.slice(0, 6) : [],
          stars: typeof repoJson.stargazers_count === 'number' ? repoJson.stargazers_count : 0,
          forks: typeof repoJson.forks_count === 'number' ? repoJson.forks_count : 0,
          updatedAt: repoJson.updated_at || null,
        };
      } catch {
        usedHtmlFallback = true;
        return {
          id: item.slug,
          name: item.slug,
          description: item.description,
          url: `https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(item.slug)}`,
          homepageUrl: null,
          primaryLanguage: item.primaryLanguage,
          languages: item.primaryLanguage ? [item.primaryLanguage] : [],
          topics: [],
          stars: 0,
          forks: 0,
          updatedAt: null,
        };
      }
    }),
  );

  return {
    repositories,
    source: usedHtmlFallback ? 'html-fallback' : 'rest',
  };
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const now = Date.now();
  const url = new URL(request.url, 'http://localhost');
  const bypassCache = url.searchParams.get('refresh') === '1';
  const readmeRepo = url.searchParams.get('readme')?.trim();
  const token = process.env.GITHUB_TOKEN?.trim();

  if (readmeRepo) {
    const excerpt = await fetchRepoReadmeExcerpt(GITHUB_USERNAME, readmeRepo, token);
    return Response.json(
      { repo: readmeRepo, readmeExcerpt: excerpt },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      },
    );
  }

  if (!bypassCache && memoryCache && memoryCache.expiresAt > now) {
    return Response.json(memoryCache.payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  }

  try {
    let payload: PinnedApiPayload;

    if (token) {
      try {
        const repositories = await fetchPinnedViaGraphQL(GITHUB_USERNAME, token);
        payload = {
          username: GITHUB_USERNAME,
          fetchedAt: new Date().toISOString(),
          source: 'graphql',
          repositories,
        };
      } catch {
        const fallback = await fetchPinnedViaProfileAndRest(GITHUB_USERNAME);
        payload = {
          username: GITHUB_USERNAME,
          fetchedAt: new Date().toISOString(),
          source: fallback.source,
          repositories: fallback.repositories,
        };
      }
    } else {
      const fallback = await fetchPinnedViaProfileAndRest(GITHUB_USERNAME);
      payload = {
        username: GITHUB_USERNAME,
        fetchedAt: new Date().toISOString(),
        source: fallback.source,
        repositories: fallback.repositories,
      };
    }

    memoryCache = {
      expiresAt: now + CACHE_TTL_MS,
      payload,
    };

    return Response.json(payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    if (memoryCache) {
      return Response.json(memoryCache.payload, {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120',
        },
      });
    }

    const message =
      error instanceof Error
        ? error.message
        : 'Unable to fetch pinned GitHub repositories.';

    return Response.json(
      { error: message },
      { status: 502 },
    );
  }
}
