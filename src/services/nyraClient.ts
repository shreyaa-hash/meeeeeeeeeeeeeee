import {
  findMatchingPinnedProject,
  generateDeterministicNyraReply,
  type NyraMessage,
  type PinnedProjectsContextState,
} from '../data/nyraKnowledge';
import { fetchPinnedProjectReadme } from './githubPinned';

export type NyraResponseMode = 'live-ai' | 'local-knowledge';

export interface NyraReplyResult {
  content: string;
  followUps: string[];
  sectionLink?: { label: string; href: string };
  mode: NyraResponseMode;
}

const MAX_INPUT_LENGTH = 600;
const REQUEST_TIMEOUT_MS = 12000;

/**
 * Optional public backend endpoint URL (never an API key).
 * Example: '/api/nyra' when deployed with the serverless handler in api/nyra.ts.
 */
const NYRA_API_ENDPOINT = import.meta.env.VITE_NYRA_API_URL?.trim() || '';

export function isLiveNyraConfigured(): boolean {
  return Boolean(NYRA_API_ENDPOINT);
}

export async function sendNyraMessage(
  rawMessage: string,
  history: readonly NyraMessage[],
  reducedMotion: boolean,
  pinnedState: PinnedProjectsContextState,
): Promise<NyraReplyResult> {
  const message = rawMessage.trim().slice(0, MAX_INPUT_LENGTH);
  if (!message) {
    throw new Error('Please enter a message before sending.');
  }

  if (!NYRA_API_ENDPOINT) {
    let readmeExcerpt: string | null = null;
    const matchedProject = findMatchingPinnedProject(
      message,
      pinnedState.projects,
    );
    if (matchedProject) {
      readmeExcerpt = await fetchPinnedProjectReadme(matchedProject.name);
    } else if (!reducedMotion) {
      await new Promise((resolve) => window.setTimeout(resolve, 240));
    }

    const fallback = generateDeterministicNyraReply(
      message,
      history,
      pinnedState,
      readmeExcerpt,
    );
    return {
      ...fallback,
      mode: 'local-knowledge',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const recentHistory = history
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    const response = await fetch(NYRA_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        message,
        history: recentHistory,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`NYRA service responded with status ${response.status}.`);
    }

    const data = (await response.json()) as {
      reply?: string;
      followUps?: string[];
      sectionLink?: { label: string; href: string };
    };

    if (!data.reply || typeof data.reply !== 'string') {
      throw new Error('Received an unexpected response from NYRA.');
    }

    return {
      content: data.reply,
      followUps: Array.isArray(data.followUps) ? data.followUps.slice(0, 3) : [],
      sectionLink: data.sectionLink,
      mode: 'live-ai',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
