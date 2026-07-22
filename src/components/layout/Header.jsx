import React from "react";
import { motion } from "framer-motion";

const tabs = [
  { id: "dashboard", label: "Directory" },
  { id: "assistant", label: "Assistant" },
];

export default function Header({ view, onChangeView }) {
  return (
    <header className="flex items-center justify-between px-4 sm:px-8 pt-4 pb-2 bg-transparent">
      <button
        type="button"
        onClick={() => onChangeView("landing")}
        className="flex items-center gap-3 text-left group"
        aria-label="Go to home"
      >
        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-neutral-900 to-neutral-700 border border-white/10 transition-transform group-hover:scale-105">
          <span className="text-[9px] tracking-[0.18em] uppercase text-neutral-300">
            AI
          </span>
        </div>
        <p className="text-sm tracking-[0.28em] uppercase text-neutral-300 group-hover:text-white transition-colors">
          AI Tools Hub
        </p>
      </button>

      <nav className="relative flex items-center gap-2 text-xs md:text-sm bg-white/5 rounded-full border border-white/10 px-1 py-1">
        {tabs.map((tab) => {
          const active = tab.id === view;
          return (
            <button
              key={tab.id}
              className="relative px-3 py-1.5 rounded-full"
              onClick={() => onChangeView(tab.id)}
            >
              {active && (
                <motion.div
                  layoutId="header-tab-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 40 }}
                />
              )}
              <span
                className={`relative z-10 ${
                  active ? "text-black" : "text-neutral-400"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}