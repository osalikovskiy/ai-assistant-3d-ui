import React from "react";
import { motion } from "framer-motion";
import { AGENTS } from "../../data/agents";

const CATEGORIES = [...new Set(AGENTS.map((a) => a.category))];

const STATS = [
  { value: AGENTS.length, label: "AI agents" },
  { value: CATEGORIES.length, label: "categories" },
  { value: "3D", label: "rendered UI" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export default function HeroPage({ onChangeView }) {
  return (
    <motion.div
      key="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center px-6 sm:px-10 lg:px-16"
    >
      {/* left-anchored copy so the 3D figure on the right stays visible */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-2xl"
      >

        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight text-neutral-50"
        >
          Every AI agent,
          <br />
          <span className="bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent">
            one cinematic hub.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-400"
        >
          Discover, compare and orchestrate the best AI tools for your workflow —
          inside a 3D-rendered, monochrome interface built for focus. Search a
          living directory, then hand your task to an assistant that recommends
          the right agents.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={() => onChangeView("dashboard")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black shadow-[0_20px_60px_rgba(255,255,255,0.12)] transition-shadow hover:shadow-[0_20px_80px_rgba(255,255,255,0.25)]"
          >
            Explore the directory
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => onChangeView("assistant")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/40 px-6 py-3 text-sm text-neutral-100 backdrop-blur-xl transition-colors hover:border-white/50 hover:bg-white/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open the assistant
          </motion.button>
        </motion.div>

        {/* stats */}
        <motion.div
          variants={item}
          className="mt-12 flex items-center gap-8 border-t border-white/10 pt-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold text-neutral-50 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* category marquee-ish chips */}
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeView("dashboard")}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll / enter hint — large, easy-to-hit target */}
      <motion.button
        type="button"
        onClick={() => onChangeView("dashboard")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 rounded-2xl px-6 py-2 sm:flex"
        aria-label="Enter the directory"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-neutral-200">
          Enter
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-lg text-neutral-200 backdrop-blur-xl transition-colors group-hover:border-white/50 group-hover:bg-white/10"
        >
          ↓
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
