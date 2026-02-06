// src/components/filters/SidebarFilters.jsx
import React from "react";

const sections = [
  {
    id: "category",
    title: "Category",
    items: ["All", "Chat", "Image", "Video", "Code", "Productivity"],
  },
  {
    id: "pricing",
    title: "Pricing",
    items: ["All", "Free", "Freemium", "Paid"],
  },
];

export default function SidebarFilters({ filters, onUpdateFilters }) {
  return (
    <aside className="flex-1 flex flex-col gap-6 px-4 py-6 text-xs text-neutral-300">
      <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 mb-2">
        Filters
      </p>
      {sections.map((section) => (
        <div key={section.id} className="space-y-2">
          <h3 className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            {section.title}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {section.items.map((item) => {
              const active = filters[section.id] === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    onUpdateFilters((prev) => ({ ...prev, [section.id]: item }))
                  }
                  className={[
                    "rounded-full border px-3 py-1 text-[11px] transition-colors",
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/10 bg-white/5 hover:border-white/40 hover:bg-white/10",
                  ].join(" ")}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}