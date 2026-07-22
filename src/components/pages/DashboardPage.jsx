import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AgentCard from "../agents/AgentCard";
import { AGENTS } from "../../data/agents";
import SidebarFilters from "../filters/SidebarFilters";

const QUICK_CATEGORIES = [
  "All",
  "Chat",
  "Image",
  "Video",
  "Code",
  "Productivity",
];

const INITIAL_VISIBLE = 6;
const LOAD_STEP = 6;

export default function DashboardPage({
  onSelectAgent,
  filters,
  onUpdateFilters,
}) {
  const [query, setQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [sortDesc, setSortDesc] = useState(true);

  const loadMoreAnchorRef = useRef(null);

  const filtered = useMemo(() => {
    const matches = AGENTS.filter((agent) => {
      const q = query.trim().toLowerCase();

      const matchesQuery =
        !q ||
        agent.name.toLowerCase().includes(q) ||
        agent.description.toLowerCase().includes(q) ||
        agent.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        filters.category === "All" || agent.category === filters.category;

      const matchesPricing =
        filters.pricing === "All" || agent.pricing === filters.pricing;

      return matchesQuery && matchesCategory && matchesPricing;
    });

    return matches.sort((a, b) =>
      sortDesc ? b.rating - a.rating : a.rating - b.rating
    );
  }, [query, filters, sortDesc]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [query, filters.category, filters.pricing]);

  useEffect(() => {
    if (visibleCount > INITIAL_VISIBLE && loadMoreAnchorRef.current) {
      loadMoreAnchorRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [visibleCount]);

  const visibleAgents = filtered.slice(0, visibleCount);
  const canShowMore = visibleCount < filtered.length;

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + LOAD_STEP, filtered.length));
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col gap-6 h-full"
      >
        <section className="relative space-y-4">
          <div className="relative max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 mb-1">
              Search agents
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl tracking-tight text-neutral-50">
              Find the right{" "}
              <span className="text-neutral-300">AI presence</span> for your
              workflow.
            </h1>
          </div>

          <div className="relative max-w-xl">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-white/20 via-white/0 to-white/20 blur-xl" />
            <div className="relative flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-2.5 backdrop-blur-xl">
              <span className="text-xs text-neutral-500 tracking-[0.25em] uppercase">
                Query
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask for an AI agent…"
                aria-label="Search AI agents"
                className="flex-1 bg-transparent text-sm text-neutral-100 placeholder:text-neutral-500 outline-none"
              />
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 text-xs">
              {QUICK_CATEGORIES.map((cat) => {
                const active = filters.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      onUpdateFilters((prev) => ({ ...prev, category: cat }))
                    }
                    className={[
                      "rounded-full border px-3 py-1 transition-all",
                      active
                        ? "border-white bg-white text-black"
                        : "border-white/10 bg-white/5 hover:border-white/40 hover:bg-white/10",
                    ].join(" ")}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-neutral-200 backdrop-blur-xl flex items-center gap-1"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
              Filters
            </button>
          </div>
        </section>

        <section className="flex-1">
          <div className="flex items-center justify-between mb-3 text-xs text-neutral-500">
            <span>
              {visibleAgents.length} of {filtered.length} agents
            </span>
            <button
              type="button"
              onClick={() => setSortDesc((prev) => !prev)}
              aria-label={`Sort by rating ${sortDesc ? "descending" : "ascending"}`}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 hover:border-white/40 hover:bg-white/10 transition-colors text-[11px]"
            >
              Rating
              <span className="text-neutral-400">
                {sortDesc ? "↓" : "↑"}
              </span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleAgents.map((agent) => (
                <motion.div
                  key={agent.id}
                  layout
                  initial={{
                    opacity: 0,
                    y: 32,
                    scale: 0.98,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    scale: 0.98,
                    filter: "blur(4px)",
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 0.61, 0.36, 1],
                  }}
                >
                  <AgentCard
                    agent={agent}
                    onClick={() => onSelectAgent(agent)}
                  />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>

          <div ref={loadMoreAnchorRef} className="h-0" />

          {canShowMore && (
            <div className="mt-6 flex justify-center">
              <motion.button
                type="button"
                onClick={handleShowMore}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-white/20 bg-black/70 px-5 py-2 text-xs uppercase tracking-[0.26em] text-neutral-100 backdrop-blur-xl flex items-center gap-2"
              >
                <span className="h-[1px] w-6 bg-white/30" />
                Show more agents
                <span className="h-[1px] w-6 bg-white/30" />
              </motion.button>
            </div>
          )}
        </section>
      </motion.div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <MobileFiltersSheet
            filters={filters}
            onUpdateFilters={onUpdateFilters}
            onClose={() => setMobileFiltersOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function MobileFiltersSheet({ filters, onUpdateFilters, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-sm lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        className="absolute inset-0"
        onClick={onClose}
        aria-label="Close filters"
      />

      <motion.div
        className="relative w-full max-w-md h-[70vh] max-h-[80vh] rounded-t-3xl border border-white/10 bg-black/92 px-4 pt-4 pb-6"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
        <div className="flex items-center justify-between mb-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-400">
            Filters
          </p>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] uppercase tracking-[0.24em] text-neutral-400"
          >
            Close
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          <SidebarFilters filters={filters} onUpdateFilters={onUpdateFilters} />
        </div>
      </motion.div>
    </motion.div>
  );
}
