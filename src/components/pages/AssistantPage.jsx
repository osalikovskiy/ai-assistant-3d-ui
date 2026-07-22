import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AGENTS } from "../../data/agents";

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "assistant",
    text: "Hi, I’m your AI tools assistant. Tell me what you’re trying to build and I’ll suggest agents or help you compose workflows.",
  },
];

const SUGGESTIONS = [
  "Find the best image model for logos",
  "Compare two chat agents for coding",
  "Help me design a workflow with 3 tools",
];

export default function AssistantPage({ activeAgent, onSwitchAgent }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useRef(null);

  const agent = activeAgent || {
    name: "AI Tools Hub assistant",
    category: "Meta",
    pricing: "—",
    rating: 4.8,
    description:
      "Meta-assistant for navigating the AI Tools Hub and composing workflows across multiple agents.",
    tags: ["Directory", "Workflows"],
    capabilities: [
      "Suggest agents based on your task",
      "Combine multiple tools into one workflow",
      "Help you craft prompts for selected agents",
    ],
  };

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length, isTyping]);

  const handleSend = async (preset) => {
    const value = (preset ?? input).trim();
    if (!value || isTyping) return;

    const userMessage = { id: Date.now(), role: "user", text: value };
    const history = [...messages, userMessage];

    setMessages(history);
    setInput("");
    setIsTyping(true);

    const assistantId = Date.now() + 1;
    let streamed = "";
    let started = false;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.text })),
          agent: { name: agent.name, category: agent.category },
          catalog: AGENTS.map((a) => ({
            name: a.name,
            category: a.category,
            pricing: a.pricing,
            rating: a.rating,
            description: a.description,
            tags: a.tags,
          })),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!res.ok || !res.body || !contentType.includes("text/plain")) {
        throw new Error("Assistant request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        streamed += decoder.decode(chunk, { stream: true });
        if (!streamed) continue;

        if (!started) {
          started = true;
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            { id: assistantId, role: "assistant", text: streamed },
          ]);
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, text: streamed } : m
            )
          );
        }
      }

      if (!started) throw new Error("Empty response");
    } catch {
      // Graceful fallback (e.g. running `npm run dev` without the /api function):
      // use the built-in local recommendation engine so the UI still works.
      setIsTyping(false);
      const fallback = buildReplyWithRecommendations(value, agent);
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== assistantId),
        { id: assistantId, role: "assistant", text: fallback },
      ]);
    }
  };

  return (
    <motion.div
      className="flex h-full flex-col lg:flex-row gap-4"
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <section className="relative flex-1 rounded-3xl border border-white/10 bg-black/60 backdrop-blur-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/60">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.3em] text-neutral-500">
              Assistant
            </span>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base text-neutral-50">
                {agent.name} session
              </h2>
              <span className="hidden sm:inline rounded-full bg-white/5 px-2 py-[2px] text-[10px] text-neutral-300">
                {agent.category}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-neutral-400">
            <span
              className={`h-2 w-2 rounded-full ${
                isTyping ? "bg-amber-300 animate-pulse" : "bg-emerald-400"
              }`}
            />
            <span>{isTyping ? "Thinking…" : "Idle"}</span>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} role={msg.role} text={msg.text} />
            ))}

            {isTyping && (
              <TypingBubble agentName={agent.name} key="typing-indicator" />
            )}
          </AnimatePresence>
        </div>

        <div className="px-4 pb-2 gap-2 flex flex-wrap text-[11px] text-neutral-300">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSend(s)}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 hover:bg-white/10 hover:border-white/40 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="border-t border-white/10 bg-black/80 px-3 py-3">
          <div className="relative rounded-full border border-white/15 bg-black/70 px-3 py-2 flex items-center gap-2">
            <input
              className="flex-1 bg-transparent text-xs sm:text-sm text-neutral-100 placeholder:text-neutral-500 outline-none"
              placeholder="Ask something or describe your task…"
              aria-label="Message the assistant"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button
              type="button"
              onClick={() => handleSend()}
              className="rounded-full bg-white text-black text-[11px] px-3 py-1.5 hover:bg-neutral-200 transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </section>

      <section className="hidden lg:flex w-80 xl:w-96 flex-col rounded-3xl border border-white/10 bg-black/70 backdrop-blur-2xl p-4 gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-2">
            Agent
          </p>
          <h3 className="text-lg text-neutral-50">{agent.name}</h3>
          <p className="mt-1 text-xs text-neutral-400">
            {agent.category} · {agent.pricing} · rating{" "}
            {agent.rating.toFixed(1)}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {agent.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] text-neutral-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-1">
            Capabilities
          </h4>
          <ul className="space-y-1.5 text-xs text-neutral-300">
            {agent.capabilities?.map((cap) => (
              <li key={cap} className="flex gap-2">
                <span className="mt-[5px] h-[3px] w-[3px] rounded-full bg-neutral-400" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={onSwitchAgent}
            className="w-full rounded-full bg-white text-black text-xs px-4 py-2 hover:bg-neutral-100 transition-colors"
          >
            Switch agent
          </button>

          {agent.url ? (
            <a
              href={agent.url}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center rounded-full border border-white/20 bg-transparent text-xs px-4 py-2 hover:bg-white/10 transition-colors text-neutral-100"
            >
              Open in original UI
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full rounded-full border border-white/10 bg-transparent text-xs px-4 py-2 text-neutral-500 opacity-50 cursor-not-allowed"
            >
              Open in original UI
            </button>
          )}
        </div>
      </section>
    </motion.div>
  );
}

function MessageBubble({ role, text }) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={[
          "max-w-[80%] rounded-2xl px-3 py-2 text-xs sm:text-sm whitespace-pre-line",
          isUser
            ? "bg-white text-black rounded-br-sm"
            : "bg-white/5 text-neutral-100 border border-white/10 rounded-bl-sm",
        ].join(" ")}
      >
        {text}
      </div>
    </motion.div>
  );
}

function buildReplyWithRecommendations(userText, focusedAgent) {
  const query = userText.toLowerCase();

  const scored = AGENTS.map((a) => {
    let score = 0;

    if (query.includes("image") || query.includes("logo"))
      if (a.category === "Image") score += 2;

    if (query.includes("chat") || query.includes("text"))
      if (a.category === "Chat") score += 2;

    if (query.includes("code") || query.includes("developer"))
      if (a.category === "Code") score += 2;

    if (query.includes("video") || query.includes("clip"))
      if (a.category === "Video") score += 2;

    if (a.tags?.some((tag) => query.includes(tag.toLowerCase()))) {
      score += 2;
    }

    score += a.rating || 0;

    return { agent: a, score };
  });

  const top = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.agent);

  const trimmed = userText.slice(0, 160);

  let base =
    `Got it. You’re asking about:\n“${trimmed}”\n\n` +
    `Here are some agents from your hub that could fit:\n`;

  if (!top.length) {
    base +=
      "- I don’t see an obvious match from tags/categories.\n" +
      "You can refine your query (for example: “image model for logos” or “chat agent for long documents”).";
  } else {
    base += top
      .map(
        (a) =>
          `• ${a.name} — ${a.category} · ${
            a.pricing
          } · rating ${a.rating.toFixed(1)}`
      )
      .join("\n");
  }

  base +=
    "\n\nYou can open any of these in the main directory or use “Use in Assistant” to focus on a single agent.";

  if (focusedAgent?.name) {
    base += `\n\nCurrent assistant focus: ${focusedAgent.name}.`;
  }

  return base;
}

function TypingBubble({ agentName }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.2 }}
      className="flex justify-start"
    >
      <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-neutral-300">
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          {agentName}
        </span>
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-300 animate-bounce [animation-delay:-0.1s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-300 animate-bounce [animation-delay:0s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-300 animate-bounce [animation-delay:0.1s]" />
        </span>
      </div>
    </motion.div>
  );
}
