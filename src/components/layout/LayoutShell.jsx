import React, { Suspense, lazy } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./Header";
import SidebarFilters from "../filters/SidebarFilters";
import AgentDetailDrawer from "../agents/AgentDetailDrawer";

// Code-split the heavy three.js scene so the first paint isn't blocked by it.
const ThreeBackground = lazy(() => import("../three/ThreeBackground"));

// Shown instantly while the 3D bundle loads (and matches the mobile fallback look).
function BackgroundFallback() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.14),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(0,0,0,0.9),_rgba(0,0,0,1))]" />
  );
}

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
  const isLanding = view === "landing";
  const showSidebar = view === "dashboard";

  return (
    <div className="min-h-screen bg-black text-neutral-50 overflow-hidden font-space">
      <Suspense fallback={<BackgroundFallback />}>
        <ThreeBackground />
      </Suspense>

      <div className="relative z-10 flex min-h-screen">
        {showSidebar && (
          <aside className="hidden lg:flex lg:w-72 border-r border-white/5 bg-black/40 backdrop-blur-2xl">
            <SidebarFilters filters={filters} onUpdateFilters={onUpdateFilters} />
          </aside>
        )}

        <div className="flex-1 flex flex-col">
          <Header view={view} onChangeView={onChangeView} />

          <main
            className={
              isLanding
                ? "relative flex-1"
                : "relative flex-1 px-4 sm:px-8 pb-8 pt-4"
            }
          >
            {!isLanding && (
              <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%),_linear-gradient(to_bottom,_rgba(0,0,0,0.2),_rgba(0,0,0,0.9))]" />
            )}

            <div className="relative z-10 h-full">
              {children}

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
