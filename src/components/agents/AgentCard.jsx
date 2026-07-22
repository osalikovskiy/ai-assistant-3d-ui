import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import CategoryIcon from "./CategoryIcon";

export default function AgentCard({ agent, onClick }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-40, 40], [8, -8]);
  const rotateY = useTransform(x, [-40, 40], [-8, 8]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    x.set(relX - rect.width / 2);
    y.set(relY - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ rotateX, rotateY }}
      whileHover={{
        y: -6,
        boxShadow: "0 40px 120px rgba(0,0,0,0.9)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.7 }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-transparent backdrop-blur-2xl"
    >
      <div className="pointer-events-none absolute inset-[1px] rounded-[22px] bg-gradient-to-b from-black/78 via-black/70 to-black/88 opacity-95" />

      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0">
        <div className="absolute inset-[-1px] rounded-3xl bg-gradient-to-b from-white/60 via-white/10 to-transparent opacity-40" />
      </div>

      <div className="relative z-10 px-4 py-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-neutral-500 mb-3">
          <span className="flex items-center gap-1.5 text-neutral-200 [text-shadow:0_0_10px_rgba(0,0,0,0.9)]">
            <CategoryIcon
              category={agent.category}
              className="h-3.5 w-3.5 text-neutral-400 group-hover:text-neutral-100 transition-colors"
            />
            {agent.category}
          </span>
          <span className="flex items-center gap-1 text-neutral-400 group-hover:text-neutral-100 transition-colors">
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
            {agent.rating.toFixed(1)}
          </span>
        </div>

        <h2 className="text-base md:text-lg text-neutral-50 mb-2">
          {agent.name}
        </h2>

        <p className="text-xs text-neutral-400 line-clamp-3 mb-3">
          {agent.description}
        </p>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap gap-1">
            {agent.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-neutral-300 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-neutral-400 group-hover:text-neutral-100 transition-colors flex items-center gap-1">
            View
            <span className="inline-block translate-y-[0.5px] group-hover:translate-x-0.5 transition-transform">
              →
            </span>
          </span>
        </div>

        <div className="pointer-events-none absolute -top-12 right-[-40px] h-32 w-32 rounded-full bg-white/10 blur-3xl opacity-60" />
      </div>
    </motion.article>
  );
}
