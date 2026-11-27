// POST /api/chat: the chatbot's server route.
//
// - The API key is read from the server environment and never leaves the server.
// - The system prompt is built from src/data/profile.ts and never sent to the browser.
// - Replies stream back as plain text.
//
// Request body:  { "messages": [{ "role": "user", "content": "..." }, ...] }
// Success:       200, text/plain stream of the reply
// Failure:       4xx/5xx, JSON { "error": "friendly message" }

import Anthropic from "@anthropic-ai/sdk";
import { profile } from "@/data/profile";
import { systemPrompt } from "@/lib/chat/systemPrompt";
import { LIMITS, validateMessages } from "@/lib/chat/validate";
import { checkRateLimit, getVisitorId } from "@/lib/chat/rateLimit";

const MODEL = "claude-opus-5-5";

const firstName = profile.name.split(" ")[0];
const FALLBACK_REPLY = `Sorry, I can't help with that. I can answer questions about ${firstName}'s skills, projects, experience, and availability.`;

function errorResponse(status: number, error: string, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

// Maps provider errors to friendly messages. Details are logged on the server only.
function providerError(err: unknown) {
  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
    console.error("[chat] AI provider rejected the API key or account settings.");
    return errorResponse(500, "The chatbot isn't set up correctly right now. Please use the Contact section instead.");
  }
  if (err instanceof Anthropic.RateLimitError) {
    console.error("[chat] AI provider rate limit or spending limit reached.");
    return errorResponse(503, "The chatbot is busy right now. Please try again in a minute.");
  }
  if (err instanceof Anthropic.APIConnectionError) {
    console.error("[chat] Could not reach the AI provider.");
    return errorResponse(503, "The chatbot couldn't connect. Please try again.");
  }
  if (err instanceof Anthropic.APIError) {
    console.error(`[chat] AI provider error ${err.status}.`);
    return errorResponse(502, "Something went wrong. Please try again.");
  }
  console.error("[chat] Unexpected error:", err instanceof Error ? err.message : err);
  return errorResponse(500, "Something went wrong. Please try again.");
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
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("[chat] ANTHROPIC_API_KEY is not set.");
    return errorResponse(500, "The chatbot isn't set up yet. Please use the Contact section instead.");
  }

  // 4. Ask the model, streaming the reply
  const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 4000,
      system: systemPrompt,
      messages: result.messages,
      output_config: { effort: "low" }, // short factual answers: fast and cheaper
      // If the model declines a request, the API retries it on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    },
    { signal: request.signal }, // stop generating if the visitor closes the chat
  );

  const encoder = new TextEncoder();
  const events = stream[Symbol.asyncIterator]();

  // Wait for the first event so connection or key problems return a proper error
  // status instead of a broken stream.
  let first: IteratorResult<Anthropic.Beta.Messages.BetaRawMessageStreamEvent>;
  try {
    first = await events.next();
  } catch (err) {
    return providerError(err);
  }

  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      const handle = (event: Anthropic.Beta.Messages.BetaRawMessageStreamEvent) => {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          sentText = true;
          controller.enqueue(encoder.encode(event.delta.text));
        }
      };

      try {
        if (!first.done) handle(first.value);
        for (let next = await events.next(); !next.done; next = await events.next()) {
          handle(next.value);
        }
        // Declined with no text (refusal on every model): send a polite fallback.
        if (!sentText) controller.enqueue(encoder.encode(FALLBACK_REPLY));
        controller.close();
      } catch (err) {
        if (request.signal.aborted) return; // visitor left; nothing to report
        console.error("[chat] Stream interrupted:", err instanceof Error ? err.message : err);
        controller.error(new Error("stream interrupted"));
      }
    },
    cancel() {
      stream.abort();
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
