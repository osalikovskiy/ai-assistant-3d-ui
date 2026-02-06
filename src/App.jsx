// src/App.jsx
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";

import LayoutShell from "./components/layout/LayoutShell";
import DashboardPage from "./components/pages/DashboardPage";
import AssistantPage from "./components/pages/AssistantPage";

export default function App() {
  const [view, setView] = useState("dashboard");
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [assistantAgent, setAssistantAgent] = useState(null);

  // filters for directory
  const [filters, setFilters] = useState({
    category: "All",
    pricing: "All",
  });

  // when user clicks "Use in Assistant" in agent drawer
  const handleUseInAssistant = (agent) => {
    if (!agent) return;
    setAssistantAgent(agent);
    setView("assistant");
  };

  // when user clicks on agent card in directory
  const handleSelectAgent = (agent) => {
    setSelectedAgent(agent);
    // также запоминаем его как активного для ассистента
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
