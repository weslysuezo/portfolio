// Checks the chat request body before anything is sent to the AI provider.

// One chat turn as the browser sends it. The route converts it to Gemini's format.
export type ChatMessage = { role: "user" | "assistant"; content: string };

export const LIMITS = {
  maxMessages: 20, // conversation turns kept per request
  maxMessageChars: 1000, // longest single visitor message
  maxTotalChars: 12000, // whole conversation
  maxBodyBytes: 50_000, // raw request size
} as const;

type Result =
  | { ok: true; messages: ChatMessage[] }
  | { ok: false; error: string };

export function validateMessages(body: unknown): Result {
  if (!body || typeof body !== "object" || !("messages" in body)) {
    return { ok: false, error: "Please send a message." };
  }

  const raw = (body as { messages: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { ok: false, error: "Please send a message." };
  }
  if (raw.length > LIMITS.maxMessages) {
    return {
      ok: false,
      error: "This conversation is getting long. Please clear the chat and start again.",
    };
  }

  const messages: ChatMessage[] = [];
  let total = 0;

  for (const item of raw) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "Invalid message format." };
    }
    const { role, content } = item as { role?: unknown; content?: unknown };

    // Only plain text from "user" and "assistant". Anything else is rejected.
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return { ok: false, error: "Invalid message format." };
    }

    const text = content.trim();
    if (!text) {
      return { ok: false, error: "Messages can't be empty." };
    }
    if (role === "user" && text.length > LIMITS.maxMessageChars) {
      return {
        ok: false,
        error: `Please keep your message under ${LIMITS.maxMessageChars} characters.`,
      };
    }

    total += text.length;
    messages.push({ role, content: text });
  }

  if (total > LIMITS.maxTotalChars) {
    return {
      ok: false,
      error: "This conversation is getting long. Please clear the chat and start again.",
    };
  }
  if (messages[0].role !== "user" || messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "Invalid message format." };
  }

  return { ok: true, messages };
}
