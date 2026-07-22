import React from "react";

/**
 * Minimal monochrome line icons per agent category. Uses `currentColor` so the
 * icon inherits the surrounding text color (and its hover transitions).
 */
const PATHS = {
  Chat: (
    <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h7A1.5 1.5 0 0 1 13 5.5v4A1.5 1.5 0 0 1 11.5 11H7l-3 2v-2H4.5A1.5 1.5 0 0 1 3 9.5v-4Z" />
  ),
  Image: (
    <>
      <rect x="3" y="3.5" width="10" height="9" rx="1.5" />
      <circle cx="6" cy="6.5" r="1" />
      <path d="m3.5 11 3-3 2.5 2.5L11 8.5l1.5 1.5" />
    </>
  ),
  Video: (
    <>
      <rect x="2.5" y="4" width="8" height="8" rx="1.5" />
      <path d="m10.5 7 3-1.5v5L10.5 9" />
    </>
  ),
  Code: <path d="m6 5.5-3 2.5 3 2.5M10 5.5l3 2.5-3 2.5M8.5 4l-1 8" />,
  Productivity: (
    <>
      <path d="M3.5 5h9M3.5 8h9M3.5 11h6" />
    </>
  ),
  Meta: (
    <>
      <circle cx="8" cy="8" r="2" />
      <circle cx="8" cy="3" r="1" />
      <circle cx="12.5" cy="10.5" r="1" />
      <circle cx="3.5" cy="10.5" r="1" />
      <path d="M8 6V4M9.5 9l2 1M6.5 9l-2 1" />
    </>
  ),
};

export default function CategoryIcon({ category, className = "h-3.5 w-3.5" }) {
  const shape = PATHS[category] || <circle cx="8" cy="8" r="2.5" />;
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}
