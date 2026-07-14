"use client";

import * as React from "react";
import Link from "next/link";
import { askAssistant } from "@/app/actions/ai";
import type { Locale } from "@/types";

interface Message {
  role: "user" | "assistant";
  text: string;
  sources?: { slug: string; name: string }[];
}

interface AiAssistantProps {
  locale: Locale;
  labels: {
    title: string;
    placeholder: string;
    send: string;
    intro: string;
    sourcesLabel: string;
    blockedResponse: string;
  };
}

export function AiAssistant({ locale, labels }: AiAssistantProps) {
  const [open, setOpen] = React.useState(false);
  // Lazy init: pre-seed the welcome message on the client so we don't need
  // an effect to set it after mount (avoids the setState-in-effect lint
  // rule and the cascading render).
  const [messages, setMessages] = React.useState<Message[]>(() => [
    { role: "assistant", text: labels.intro },
  ]);
  const [input, setInput] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const scrollerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight;
    }
  }, [messages, pending]);

  const send = async () => {
    const text = input.trim();
    if (!text || pending) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setPending(true);
    try {
      const result = await askAssistant(text, locale);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: result.message,
          sources: result.sources.map((s) => ({ slug: s.slug, name: s.name })),
        },
      ]);
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={labels.title}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] shadow-lg transition-transform duration-[var(--duration)] hover:scale-105"
      >
        {open ? "×" : "✦"}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={labels.title}
          className="fixed bottom-24 right-6 z-40 flex h-[28rem] w-80 max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-[color:var(--color-background)] shadow-2xl"
        >
          <div className="border-b px-4 py-3">
            <p className="text-sm font-semibold">{labels.title}</p>
          </div>
          <div
            ref={scrollerRef}
            className="flex-1 space-y-2 overflow-y-auto p-3 text-sm"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={[
                  "rounded-[var(--radius)] px-3 py-2",
                  m.role === "user"
                    ? "ml-auto max-w-[80%] bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]"
                    : "mr-auto max-w-[85%] bg-[color:var(--color-muted)]",
                ].join(" ")}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                {m.sources && m.sources.length > 0 && (
                  <ul className="mt-2 space-y-1 border-t pt-2 text-xs">
                    <li className="text-[color:var(--color-muted-foreground)]">
                      {labels.sourcesLabel}:
                    </li>
                    {m.sources.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${locale}/products/${s.slug}`}
                          className="underline-offset-2 hover:underline"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {pending && (
              <p className="mr-auto max-w-[85%] rounded-[var(--radius)] bg-[color:var(--color-muted)] px-3 py-2 text-sm">
                …
              </p>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex gap-1 border-t p-2"
          >
            <label htmlFor="ai-input" className="sr-only">
              {labels.placeholder}
            </label>
            <input
              id="ai-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.placeholder}
              className="h-9 flex-1 rounded-[var(--radius)] border bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="h-9 rounded-[var(--radius)] bg-[color:var(--color-primary)] px-3 text-sm font-medium text-[color:var(--color-primary-foreground)] disabled:opacity-50"
            >
              {labels.send}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
