// src/components/agents/AgentDetailDrawer.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function AgentDetailDrawer({
  agent,
  onClose,
  onUseInAssistant,
}) {
  if (!agent) return null;

  return (
    <motion.div
      className="fixed inset-0 z-40 flex justify-end bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Desktop: click on dark area closes drawer */}
      <button
        type="button"
        className="hidden lg:block flex-1"
        onClick={onClose}
      />

      <AgentPanel
        agent={agent}
        onClose={onClose}
        onUseInAssistant={onUseInAssistant}
      />
    </motion.div>
  );
}

function AgentPanel({ agent, onClose, onUseInAssistant }) {
  return (
    <motion.section
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 280, damping: 30 }}
      className="
        relative
        w-full
        h-full
        bg-black/92
        backdrop-blur-2xl
        border-l border-white/10
        flex flex-col

        sm:max-w-md
        lg:max-w-lg
        lg:h-[92vh]
        lg:my-4
        lg:mr-4
        lg:rounded-3xl
      "
    >
      {/* soft highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]" />

      {/* scrollable content */}
      <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-4 pb-24">
        {/* header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-1">
              Agent
            </p>
            <h2 className="text-xl text-neutral-50">{agent.name}</h2>
            <p className="mt-1 text-xs text-neutral-400">
              {agent.category} · {agent.pricing} · rating{" "}
              {agent.rating.toFixed(1)}
            </p>

            {agent.tags && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {agent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* close */}
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xs text-neutral-200 hover:bg-white hover:text-black transition-colors"
          >
            ×
          </button>
        </div>

        {/* description */}
        <p className="text-sm text-neutral-200 mb-5">{agent.description}</p>

        {/* capabilities */}
        {agent.capabilities && agent.capabilities.length > 0 && (
          <div className="mb-5">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-2">
              Capabilities
            </h3>
            <ul className="space-y-1.5 text-sm text-neutral-200">
              {agent.capabilities.map((cap) => (
                <li key={cap} className="flex gap-2 text-neutral-300">
                  <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-neutral-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* use cases */}
        {agent.useCases && agent.useCases.length > 0 && (
          <div className="mb-4">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-2">
              Use cases
            </h3>
            <div className="space-y-2 text-xs text-neutral-200">
              {agent.useCases.map((use, i) => (
                <div
                  key={use}
                  className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
                >
                  <p className="text-[10px] text-neutral-400 mb-1">#{i + 1}</p>
                  <p>{use}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MOBILE / TABLET actions – directly under text */}
        <div className="mt-5 border-t border-white/10 pt-4 flex flex-wrap gap-2 justify-between lg:hidden">
          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-full bg-white text-black text-xs px-4 py-2 hover:bg-neutral-100 transition-colors"
              onClick={() => {
                onClose?.();
                onUseInAssistant?.(agent);
              }}
            >
              Use in Assistant
            </button>
            <a
              href={agent.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-transparent text-xs px-4 py-2 hover:bg-white/10 transition-colors text-neutral-100"
            >
              Open website
            </a>
          </div>

          <CopyLinkButton url={agent.url} />
        </div>
      </div>

      {/* DESKTOP footer actions – pinned to bottom */}
      <div className="relative z-10 hidden lg:flex border-t border-white/10 bg-black/95 px-5 py-3 flex-wrap gap-2 justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-full bg-white text-black text-xs px-4 py-2 hover:bg-neutral-100 transition-colors"
            onClick={() => {
              onClose?.();
              onUseInAssistant?.(agent);
            }}
          >
            Use in Assistant
          </button>
          <a
            href={agent.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 bg-transparent text-xs px-4 py-2 hover:bg-white/10 transition-colors text-neutral-100"
          >
            Open website
          </a>
        </div>

        <CopyLinkButton url={agent.url} />
      </div>
    </motion.section>
  );
}

function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!url || !navigator?.clipboard) return;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.96 }}
      className="relative inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] leading-none px-3 py-2 text-neutral-200 gap-1.5 overflow-hidden"
    >
      {/* зелёный индикатор только когда скопировано */}
      {copied && (
        <span className="flex h-3 w-3 items-center justify-center">
          <span className="h-3 w-3 rounded-full border border-emerald-300/80 bg-emerald-300/10" />
          <span className="absolute h-2 w-2 rounded-full bg-emerald-300" />
        </span>
      )}

      {/* текст с плавной сменой Copy link ↔ Copied */}
      <motion.span
        key={copied ? "copied" : "copy"}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {copied ? "Copied" : "Copy link"}
      </motion.span>
    </motion.button>
  );
}
