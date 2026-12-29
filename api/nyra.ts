/**
 * Lightweight serverless backend proxy for NYRA (optional live AI activation).
 *
 * Security:
 * - Reads provider API keys strictly from server environment variables
 *   (GEMINI_API_KEY). Never expose private keys in VITE_* frontend env vars.
 * - Validates and bounds incoming message length and conversation history.
 */

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_ITEMS = 6;

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

const PORTFOLIO_CONTEXT = `You are NYRA, Shreya Gupta's personal AI portfolio assistant.
Be friendly, conversational, confident, concise, and strictly grounded in these facts:
- Name: Shreya Gupta | Education: B.Tech CSE (IoT), NIET, Greater Noida (Expected Graduation: 2028).
- Interests: Full-Stack Development, AI/ML, Generative AI, DSA & Problem Solving.
- Projects:
  01. PPTato (AI Presentation Platform) — Live: https://pp-tato.vercel.app/ | Backend: https://pptato.onrender.com/ | GitHub: https://github.com/shreyaa-hash/PPTato-
  02. Oopsie AI (AI Video Creation) — prompt-to-video platform (Private repository; live demo pending).
  03. Smart Inventory & Supply Chain Analytics — GitHub: https://github.com/shreyaa-hash/SMART-INVENTORY-SUPPLY-CHAIN-ANALYTICS-PLATFORM | Backend: https://github.com/shreyaa-hash/smart-inventory-backend (live demo pending).
  04. Mental Health Score Prediction — GitHub: https://github.com/shreyaa-hash/mental_health_scoreprediction (live demo pending).
  05. Smart Campus Parking — Live: https://hsrp-smart-parking-demo.onrender.com/ | GitHub: https://github.com/shreyaa-hash/hsrp-smart-campus-parking
  06. GitHub Clone — Live: https://github-clone-frontend-iota.vercel.app/ (Frontend repository is private).
- Skills: Java, Python, JavaScript, TypeScript, SQL, HTML5, CSS3, React, Tailwind CSS, Vite, FastAPI, Flask, Spring Boot, REST APIs, JWT Auth, MySQL, MongoDB, MongoDB Atlas, ML, Deep Learning, NLP, Computer Vision, OpenCV, OCR, LLMs, RAG, Generative AI, Ollama, AI Integration, Git, GitHub, VS Code, Postman, Vercel, Render, FFmpeg, IoT, Raspberry Pi, Data Analytics.
- Contact: GitHub https://github.com/shreyaa-hash (Email and LinkedIn pending configuration).
Never fabricate experience, metrics, or unverified links. Redirect off-topic questions politely to Shreya's portfolio.`;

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
        systemInstruction: { parts: [{ text: PORTFOLIO_CONTEXT }] },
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
