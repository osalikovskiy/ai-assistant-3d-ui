import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import LayoutShell from "./components/layout/LayoutShell";
import HeroPage from "./components/pages/HeroPage";
import DashboardPage from "./components/pages/DashboardPage";
import AssistantPage from "./components/pages/AssistantPage";

// Deep-linkable views via the URL hash, so a specific screen can be shared.
const VIEW_TO_HASH = {
  landing: "#/",
  dashboard: "#/directory",
  assistant: "#/assistant",
};
const HASH_TO_VIEW = {
  "": "landing",
  "#/": "landing",
  "#/directory": "dashboard",
  "#/assistant": "assistant",
};

const readHashView = () =>
  (typeof window !== "undefined" && HASH_TO_VIEW[window.location.hash]) ||
  "landing";

export default function App() {
  const [view, setView] = useState(readHashView);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [assistantAgent, setAssistantAgent] = useState(null);

  const [filters, setFilters] = useState({
    category: "All",
    pricing: "All",
  });

  // Keep the URL hash in sync with the current view (for shareable deep links)…
  useEffect(() => {
    const target = VIEW_TO_HASH[view] || "#/";
    if (window.location.hash !== target) {
      window.history.replaceState(null, "", target);
    }
  }, [view]);

  // …and react to back/forward navigation or a pasted deep link.
  useEffect(() => {
    const onHashChange = () => setView(readHashView());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleUseInAssistant = (agent) => {
    if (!agent) return;
    setAssistantAgent(agent);
    setView("assistant");
  };

  const handleSelectAgent = (agent) => {
    setSelectedAgent(agent);
    setAssistantAgent(agent);
  };

  return (
    <LayoutShell
      view={view}
      onChangeView={setView}
      selectedAgent={selectedAgent}
      onCloseAgent={() => setSelectedAgent(null)}
      filters={filters}
      onUpdateFilters={setFilters}
      onUseInAssistant={handleUseInAssistant}
    >
      <AnimatePresence mode="wait">
        {view === "landing" && (
          <HeroPage key="landing" onChangeView={setView} />
        )}

        {view === "dashboard" && (
          <DashboardPage
            key="dashboard"
            onSelectAgent={handleSelectAgent}
            filters={filters}
            onUpdateFilters={setFilters}
          />
        )}

        {view === "assistant" && (
          <AssistantPage
            key="assistant"
            activeAgent={assistantAgent || selectedAgent}
            onSwitchAgent={() => setView("dashboard")}
          />
        )}
      </AnimatePresence>
    </LayoutShell>
  );
}
