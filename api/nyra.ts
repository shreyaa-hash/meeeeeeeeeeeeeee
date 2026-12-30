/**
 * Lightweight serverless backend proxy for NYRA (optional live AI activation).
 *
 * Security:
 * - Reads provider API keys strictly from server environment variables
 *   (GEMINI_API_KEY). Never expose private keys in VITE_* frontend env vars.
 * - Validates and bounds incoming message length and conversation history.
 */

import githubPinnedHandler, { type PinnedRepository } from './github-pinned';

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_ITEMS = 6;

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function buildPortfolioContext(pinnedRepos: readonly PinnedRepository[]): string {
  const projectsText =
    pinnedRepos.length > 0
      ? pinnedRepos
          .map(
            (repo, index) =>
              `${String(index + 1).padStart(2, '0')}. ${repo.name} (${repo.primaryLanguage ?? 'Repository'})${repo.description ? ` — ${repo.description}` : ''} | GitHub: ${repo.url}${repo.homepageUrl ? ` | Live: ${repo.homepageUrl}` : ''}`,
          )
          .join('\n  ')
      : 'No pinned repositories are currently listed on github.com/shreyaa-hash.';

  return `You are NYRA, Shreya Gupta's personal AI portfolio assistant.
Be friendly, conversational, confident, concise, and strictly grounded in these facts:
- Name: Shreya Gupta | Education: B.Tech CSE (IoT), NIET, Greater Noida (Expected Graduation: 2028).
- Interests: Full-Stack Development, AI/ML, Generative AI, LLMs, RAG, DSA & Problem Solving.
- Pinned GitHub Repositories (https://github.com/shreyaa-hash):
  ${projectsText}
- Skills: Java, Python, JavaScript, TypeScript, SQL, HTML5, CSS3, React, Tailwind CSS, Vite, FastAPI, Flask, Spring Boot, REST APIs, JWT Auth, MySQL, MongoDB, MongoDB Atlas, ML, Deep Learning, NLP, Computer Vision, OpenCV, OCR, LLMs, RAG, Generative AI, Ollama, AI Integration, Git, GitHub, VS Code, Postman, Vercel, Render, FFmpeg, IoT, Raspberry Pi, Data Analytics.
- Contact: GitHub https://github.com/shreyaa-hash (Email and LinkedIn pending configuration).
Never fabricate experience, metrics, unpinned projects, or unverified links. Redirect off-topic questions politely to Shreya's portfolio.`;
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'AI provider key is not configured on the server.' },
      { status: 503 },
    );
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = (await request.json()) as { message?: unknown; history?: unknown };
  } catch {
    return Response.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (typeof body.message !== 'string') {
    return Response.json({ error: 'Message must be a string.' }, { status: 400 });
  }

  const message = body.message.trim();
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Message must be between 1 and ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const safeHistory: IncomingMessage[] = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is IncomingMessage =>
            Boolean(item) &&
            typeof item === 'object' &&
            ((item as IncomingMessage).role === 'user' ||
              (item as IncomingMessage).role === 'assistant') &&
            typeof (item as IncomingMessage).content === 'string',
        )
        .slice(-MAX_HISTORY_ITEMS)
    : [];

  let pinnedRepos: PinnedRepository[] = [];
  try {
    const pinnedRes = await githubPinnedHandler(
      new Request('http://localhost/api/github-pinned', { method: 'GET' }),
    );
    if (pinnedRes.ok) {
      const pinnedJson = (await pinnedRes.json()) as {
        repositories?: PinnedRepository[];
      };
      pinnedRepos = pinnedJson.repositories ?? [];
    }
  } catch {
    pinnedRepos = [];
  }

  const model = process.env.NYRA_GEMINI_MODEL || 'gemini-2.5-flash';
  const contents = [
    ...safeHistory.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content.slice(0, MAX_MESSAGE_LENGTH) }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ];

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildPortfolioContext(pinnedRepos) }] },
        contents,
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 450,
        },
      }),
    },
  );

  if (!upstream.ok) {
    return Response.json(
      { error: 'Upstream AI provider request failed.' },
      { status: 502 },
    );
  }

  const result = (await upstream.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const reply =
    result.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
    'I could not generate a response right now. Please try again.';

  return Response.json({ reply });
}
