"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Bot, RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import { chatText, suggestedQuestions } from "@/data/chat";
import { LIMITS } from "@/lib/chat/validate";

type Message = { role: "user" | "assistant"; content: string };
type Status = "idle" | "waiting" | "streaming" | "error";

const GENERIC_ERROR = "Something went wrong. Please try again.";

// Below the "sm" breakpoint the panel fills the screen and acts as a modal dialog.
const PHONE_QUERY = "(max-width: 639px)";

function subscribePhone(onChange: () => void) {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const busy = status === "waiting" || status === "streaming";

  const isPhone = useSyncExternalStore(
    subscribePhone,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
  const fullScreen = open && isPhone;

  // While the chat fills the screen, the page behind it can't be focused, clicked, or scrolled
  useEffect(() => {
    const page = document.getElementById("page");
    if (page) page.inert = fullScreen;
    document.body.style.overflow = fullScreen ? "hidden" : "";
    return () => {
      if (page) page.inert = false;
      document.body.style.overflow = "";
    };
  }, [fullScreen]);

  // Focus the input when the panel opens; return focus to the chat button when it closes
  const returnFocus = useRef(false);
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status, open]);

  // A link ending in #chat (for example https://your-site/#chat) opens the assistant right away
  useEffect(() => {
    function openFromLink() {
      if (window.location.hash === "#chat") setOpen(true);
    }
    const frame = requestAnimationFrame(openFromLink); // after the page has rendered
    window.addEventListener("hashchange", openFromLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromLink);
    };
  }, []);

  // Stop any reply in progress if the component goes away
  useEffect(() => () => abortRef.current?.abort(), []);

  function close() {
    returnFocus.current = true; // focus moves once the button is visible again
    setOpen(false);
  }

  // Sends the conversation (ending with a user message) and streams the reply in.
  async function send(history: Message[]) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setMessages(history);
    setError("");
    setStatus("waiting");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? GENERIC_ERROR);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setStatus("streaming");
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      reply += decoder.decode();

      if (!reply.trim()) throw new Error(GENERIC_ERROR);
      setMessages([...history, { role: "assistant", content: reply }]);
      setStatus("idle");
    } catch (err) {
      if (controller.signal.aborted) return; // cleared or replaced on purpose
      // Drop any half-finished reply so Try Again starts clean
      setMessages(history);
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : GENERIC_ERROR);
      setStatus("error");
    }
  }

  function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setInput("");
    send([...messages, { role: "user", content: text }]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  // Enter sends; Shift+Enter adds a new line
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(input);
    }
  }

  function retry() {
    if (messages.length > 0) send(messages);
  }

  function clearChat() {
    abortRef.current?.abort();
    setMessages([]);
    setInput("");
    setError("");
    setStatus("idle");
    inputRef.current?.focus();
  }

  const showSuggestions = messages.length === 0 && !busy;
  const tooLong = input.length > LIMITS.maxMessageChars;

  return (
    <>
      {/* Floating button */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : `${chatText.title}: open the AI chat assistant`}
        className={`group fixed bottom-4 right-4 z-50 h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-linear-to-br from-primary to-accent px-4 text-primary-foreground shadow-xl shadow-accent/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/40 sm:bottom-6 sm:right-6 ${
          open ? "hidden sm:inline-flex" : "inline-flex"
        }`}
      >
        {/* Soft pulsing ring while the chat is closed */}
        {!open && (
          <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping-slow rounded-full bg-accent/40" />
        )}
        {open ? (
          <X aria-hidden="true" className="h-6 w-6" />
        ) : (
          <Bot aria-hidden="true" className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
        )}
        <span aria-hidden="true" className="hidden text-sm font-semibold sm:inline">
          {open ? "Close" : chatText.title}
        </span>
      </button>

      {/* Chat panel: full screen on phones, a card in the corner on larger screens */}
      <div
        id="chat-panel"
        role="dialog"
        aria-modal={fullScreen}
        aria-labelledby="chat-title"
        hidden={!open}
        onKeyDown={(e) => e.key === "Escape" && close()}
        className="fixed inset-0 z-50 flex-col bg-background sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(36rem,calc(100dvh-8rem))] sm:w-96 sm:rounded-2xl sm:border sm:border-border sm:shadow-2xl [&:not([hidden])]:flex"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-border bg-linear-to-r from-accent/10 to-transparent px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-primary-foreground shadow-md">
              <Bot className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
            </span>
            <div>
              <h2 id="chat-title" className="font-semibold">
                {chatText.title}
              </h2>
              <p className="text-xs text-muted">AI assistant powered by Google Gemini</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={clearChat}
              disabled={messages.length === 0 && !error}
              className="group inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted transition hover:bg-surface hover:text-foreground disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-enabled:group-hover:-rotate-180" />
              {/* Icon only on very narrow phones; screen readers still hear the label */}
              <span className="max-[400px]:sr-only">Clear chat</span>
            </button>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-lg transition hover:bg-surface hover:text-accent"
            >
              <X aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          role="log"
          aria-live="polite"
          aria-busy={busy}
          aria-label="Chat messages"
          className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
        >
          <Bubble role="assistant">{chatText.welcome}</Bubble>

          {messages.map((m, i) => (
            <Bubble key={i} role={m.role}>
              {m.content}
            </Bubble>
          ))}

          {status === "waiting" && (
            <div className="flex items-end justify-start gap-2" role="status">
              <span className="sr-only">The assistant is typing</span>
              <BotAvatar />
              <span aria-hidden="true" className="flex gap-1 rounded-2xl rounded-bl-sm border border-border bg-surface px-4 py-3">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="h-2 w-2 animate-bounce rounded-full bg-muted motion-reduce:animate-none"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
            </div>
          )}

          {status === "error" && (
            <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
              <p>{error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-2 rounded-md bg-red-900 px-3 py-1.5 font-semibold text-white hover:opacity-90 dark:bg-red-100 dark:text-red-950"
              >
                Try again
              </button>
            </div>
          )}

          {showSuggestions && (
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                Try asking:
              </p>
              <ul className="flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => ask(q)}
                      className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1.5 text-left text-sm transition duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-primary-foreground"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t border-border p-3">
          <div className="flex items-end gap-2">
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={chatText.placeholder}
              rows={1}
              maxLength={LIMITS.maxMessageChars}
              aria-describedby="chat-hint"
              className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-border bg-surface px-3 py-2.5 text-base transition placeholder:text-muted focus:border-accent focus:bg-background"
            />
            <button
              type="submit"
              disabled={busy || !input.trim() || tooLong}
              aria-label="Send message"
              className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-accent text-primary-foreground shadow-md transition hover:shadow-lg hover:shadow-accent/30 disabled:opacity-40 disabled:shadow-none"
            >
              <SendHorizontal aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-enabled:group-hover:translate-x-0.5" />
            </button>
          </div>
          <p id="chat-hint" className="mt-2 flex justify-between gap-2 text-xs text-muted">
            <span>{chatText.disclaimer}</span>
            {input.length > LIMITS.maxMessageChars * 0.8 && (
              <span className="shrink-0">
                {input.length}/{LIMITS.maxMessageChars}
              </span>
            )}
          </p>
        </form>
      </div>
    </>
  );
}

function Bubble({ role, children }: { role: Message["role"]; children: string }) {
  const isUser = role === "user";
  return (
    <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <BotAvatar />}
      <p className="sr-only">{isUser ? "You said:" : "Assistant said:"}</p>
      <p
        className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-linear-to-br from-primary to-accent text-primary-foreground shadow-md"
            : "rounded-bl-sm border border-border bg-surface text-foreground"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function BotAvatar() {
  return (
    <span
      aria-hidden="true"
      className="mb-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-2 text-primary-foreground"
    >
      <Bot className="h-4 w-4" />
    </span>
  );
}
