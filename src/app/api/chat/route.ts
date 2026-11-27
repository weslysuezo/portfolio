// POST /api/chat: the chatbot's server route, powered by Google Gemini.
//
// - The API key (GEMINI_API_KEY) is read from the server environment and never leaves the server.
// - The system prompt is built from src/data/profile.ts and never sent to the browser.
// - Free-tier Gemini chats may be used by Google to improve its products, so only public
//   portfolio content goes into the prompt.
// - Replies stream back as plain text.
//
// Request body:  { "messages": [{ "role": "user", "content": "..." }, ...] }
// Success:       200, text/plain stream of the reply
// Failure:       4xx/5xx, JSON { "error": "friendly message" }

import { ApiError, GoogleGenAI, type Content, type GenerateContentResponse } from "@google/genai";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { systemPrompt } from "@/lib/chat/systemPrompt";
import { LIMITS, validateMessages, type ChatMessage } from "@/lib/chat/validate";
import { checkRateLimit, getVisitorId } from "@/lib/chat/rateLimit";

// A free-tier Flash-Lite model: fast and cheap for short answers.
// Set GEMINI_MODEL to use a different model without changing code.
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

// Caps the reply length (thinking included) so a single answer can't run long.
const MAX_OUTPUT_TOKENS = 2048;

const firstName = profile.name.split(" ")[0];
const FALLBACK_REPLY = `Sorry, I can't help with that. I can answer questions about ${firstName}'s skills, projects, and experience.`;
const emailMe = isFilled(profile.contact.email) ? ` or email me at ${profile.contact.email}` : "";

function errorResponse(status: number, error: string, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

const SETUP_ERROR = "The chatbot isn't set up correctly right now. Please use the Contact section instead.";

// Maps Gemini errors to friendly messages. Details are logged on the server only.
function providerError(err: unknown) {
  if (err instanceof ApiError) {
    if (err.status === 429) {
      console.error("[chat] Gemini rate limit reached (HTTP 429).");
      return errorResponse(503, `The assistant is busy. Please try again in a minute${emailMe}.`);
    }
    if (err.status === 401 || err.status === 403 || (err.status === 400 && /api key/i.test(err.message))) {
      console.error(`[chat] Gemini rejected the API key (HTTP ${err.status}). Check GEMINI_API_KEY.`);
      return errorResponse(500, SETUP_ERROR);
    }
    if (err.status === 404) {
      console.error("[chat] Gemini model not found (HTTP 404). Check GEMINI_MODEL.");
      return errorResponse(500, SETUP_ERROR);
    }
    console.error(`[chat] Gemini error (HTTP ${err.status}).`);
    return errorResponse(502, "Something went wrong. Please try again.");
  }
  // Anything else is usually a network problem reaching Google
  console.error("[chat] Could not reach Gemini:", err instanceof Error ? err.message : err);
  return errorResponse(503, "The chatbot couldn't connect. Please try again.");
}

// Gemini calls the assistant's turns "model" and wraps text in parts.
function toGeminiContents(messages: ChatMessage[]): Content[] {
  return messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
}

export async function POST(request: Request) {
  // 1. Per-visitor rate limit
  const limit = checkRateLimit(getVisitorId(request.headers));
  if (!limit.ok) {
    return errorResponse(
      429,
      "You're sending messages too quickly. Please wait a moment and try again.",
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  // 2. Read and validate the body
  // Reject oversized bodies before reading them
  const declaredSize = Number(request.headers.get("content-length") ?? 0);
  if (declaredSize > LIMITS.maxBodyBytes) {
    return errorResponse(413, "That message is too long.");
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > LIMITS.maxBodyBytes) {
      return errorResponse(413, "That message is too long.");
    }
    body = JSON.parse(text);
  } catch {
    return errorResponse(400, "Invalid request.");
  }

  const result = validateMessages(body);
  if (!result.ok) return errorResponse(400, result.error);

  // 3. The key must be set on the server (.env.local locally, Vercel settings when live).
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("[chat] GEMINI_API_KEY is not set.");
    return errorResponse(500, "The chatbot isn't set up yet. Please use the Contact section instead.");
  }

  // 4. Ask Gemini, streaming the reply
  const ai = new GoogleGenAI({ apiKey });

  // Wait for the first chunk so key, model, or rate-limit problems return a proper error
  // status instead of a broken stream.
  let chunks: AsyncGenerator<GenerateContentResponse>;
  let first: IteratorResult<GenerateContentResponse>;
  try {
    chunks = await ai.models.generateContentStream({
      model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
      contents: toGeminiContents(result.messages),
      config: {
        systemInstruction: systemPrompt,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        abortSignal: request.signal, // stop reading if the visitor closes the chat
      },
    });
    first = await chunks.next();
  } catch (err) {
    return providerError(err);
  }

  const encoder = new TextEncoder();

  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      const handle = (chunk: GenerateContentResponse) => {
        const text = chunk.text;
        if (text) {
          sentText = true;
          controller.enqueue(encoder.encode(text));
        }
      };

      try {
        if (!first.done) handle(first.value);
        for (let next = await chunks.next(); !next.done; next = await chunks.next()) {
          handle(next.value);
        }
        // Blocked or empty reply (for example a safety filter): send a polite fallback.
        if (!sentText) controller.enqueue(encoder.encode(FALLBACK_REPLY));
        controller.close();
      } catch (err) {
        if (request.signal.aborted) return; // visitor left; nothing to report
        console.error("[chat] Stream interrupted:", err instanceof Error ? err.message : err);
        controller.error(new Error("stream interrupted"));
      }
    },
    async cancel() {
      await chunks.return(undefined);
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
