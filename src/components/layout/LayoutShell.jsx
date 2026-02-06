// src/components/layout/LayoutShell.jsx
import React from "react";
import { AnimatePresence } from "framer-motion";
import ThreeBackground from "../three/ThreeBackground";
import Header from "./Header";
import SidebarFilters from "../filters/SidebarFilters";
import AgentDetailDrawer from "../agents/AgentDetailDrawer";

export default function LayoutShell({
  children,
  view,
  onChangeView,
  selectedAgent,
  onCloseAgent,
  filters,
  onUpdateFilters,
  onUseInAssistant,
}) {
  return (
    <div className="min-h-screen bg-black text-neutral-50 overflow-hidden font-space">
      {/* 3D background */}
      <ThreeBackground />

      {/* UI shell */}
      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:w-72 border-r border-white/5 bg-black/40 backdrop-blur-2xl">
          <SidebarFilters filters={filters} onUpdateFilters={onUpdateFilters} />
        </aside>

        {/* Main column */}
        <div className="flex-1 flex flex-col">
          <Header view={view} onChangeView={onChangeView} />

          <main className="relative flex-1 px-4 sm:px-8 pb-8 pt-4">
            {/* subtle top highlight + bottom darkening */}
            <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%),_linear-gradient(to_bottom,_rgba(0,0,0,0.2),_rgba(0,0,0,0.9))]" />

            <div className="relative z-10 h-full">
              {children}

              {/* Agent drawer above page content */}
              <AnimatePresence>
                {selectedAgent && (
                  <AgentDetailDrawer
                    agent={selectedAgent}
                    onClose={onCloseAgent}
                    onUseInAssistant={onUseInAssistant}
                  />
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
