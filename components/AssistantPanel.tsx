"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";

import type { AssistantChatMessage, AssistantStreamEvent } from "@/lib/ai/stream-protocol";

interface SuggestedLot {
  id: string;
  name: string;
}

interface ChatEntry extends AssistantChatMessage {
  lots?: SuggestedLot[];
  isError?: boolean;
}

interface AssistantPanelProps {
  enabled: boolean;
  onSuggestLots: (lotIds: string[]) => void;
}

const EXAMPLES = [
  "Kadıköy'de boş yer var mı?",
  "Şişli'de 2,5 saat park etmek kaç TL?",
  "Şu an en boş otopark hangisi?"
];

// Only the last few turns are sent; the server caps history at 20 messages.
const HISTORY_LIMIT = 10;

export default function AssistantPanel({ enabled, onSuggestLots }: AssistantPanelProps) {
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  useEffect(() => () => abortRef.current?.abort(), []);

  function updateLast(update: (entry: ChatEntry) => ChatEntry) {
    setEntries((current) => [...current.slice(0, -1), update(current[current.length - 1])]);
  }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || isStreaming) {
      return;
    }

    const history: AssistantChatMessage[] = [
      ...entries
        .filter((entry) => !entry.isError && entry.content)
        .map(({ role, content }) => ({ role, content })),
      { role: "user" as const, content: text }
    ].slice(-HISTORY_LIMIT);

    setInput("");
    setEntries((current) => [
      ...current,
      { role: "user", content: text },
      { role: "assistant", content: "" }
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        updateLast((entry) => ({
          ...entry,
          content: data.error ?? "Asistana ulaşılamadı.",
          isError: true
        }));
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const event = JSON.parse(line) as AssistantStreamEvent;
          if (event.type === "text") {
            updateLast((entry) => ({ ...entry, content: entry.content + event.text }));
          } else if (event.type === "lots") {
            updateLast((entry) => ({ ...entry, lots: event.lots }));
            onSuggestLots(event.lots.map((lot) => lot.id));
          } else if (event.type === "error") {
            updateLast((entry) => ({
              ...entry,
              content: entry.content ? `${entry.content}\n${event.message}` : event.message,
              isError: !entry.content
            }));
          }
        }
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        updateLast((entry) => ({
          ...entry,
          content: "Bağlantı kesildi. Tekrar deneyin.",
          isError: true
        }));
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  return (
    <section aria-label="AI otopark asistanı" className="assistant-panel">
      <header className="assistant-header">
        <span className="assistant-mark">AI</span>
        <div>
          <p className="eyebrow">Otopark asistanı</p>
          <h2>Nereye park edeyim?</h2>
        </div>
      </header>

      <div className="assistant-log" ref={scrollRef}>
        {entries.length === 0 ? (
          <div className="assistant-empty">
            <p>
              {enabled
                ? "Boş yer, doluluk veya ücret tahmini sorun. Yanıtlar yalnızca ParkEt verisine dayanır."
                : "Asistan bu ortamda yapılandırılmamış (ANTHROPIC_API_KEY yok)."}
            </p>
            {enabled && (
              <div className="assistant-examples">
                {EXAMPLES.map((example) => (
                  <button key={example} onClick={() => void ask(example)} type="button">
                    {example}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          entries.map((entry, index) => (
            <div
              className={`assistant-bubble assistant-bubble-${entry.role} ${
                entry.isError ? "assistant-bubble-error" : ""
              }`}
              key={index}
            >
              {entry.content ||
                (isStreaming && index === entries.length - 1 ? (
                  <span className="assistant-typing">Yazıyor…</span>
                ) : null)}
              {entry.lots && entry.lots.length > 0 && (
                <div className="assistant-lots">
                  {entry.lots.map((lot) => (
                    <Link href={`/park/${lot.id}`} key={lot.id}>
                      {lot.name} → Park et
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <form className="assistant-form" onSubmit={handleSubmit}>
        <input
          aria-label="Asistana sorun"
          disabled={!enabled || isStreaming}
          maxLength={500}
          onChange={(event) => setInput(event.target.value)}
          placeholder={enabled ? "Örn. Beşiktaş'ta 3 saat kaç TL?" : "Asistan kapalı"}
          value={input}
        />
        <button
          className="primary-button"
          disabled={!enabled || isStreaming || !input.trim()}
          type="submit"
        >
          Sor
        </button>
      </form>
      <small className="assistant-note">
        Kişisel bilgileriniz (ad, e-posta, plaka) asistana gönderilmez.
      </small>
    </section>
  );
}
