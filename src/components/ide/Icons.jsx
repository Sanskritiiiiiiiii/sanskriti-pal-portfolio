import React from "react";

// Tiny, hand-tuned file-type badges (One Dark Pro palette).
export const FileIcon = ({ kind = "md", className = "" }) => {
  const map = {
    md: { label: "MD", color: "#61afef" },
    tsx: { label: "TSX", color: "#56b6c2" },
    py: { label: "PY", color: "#e5c07b" },
    json: { label: "{}", color: "#d19a66" },
    js: { label: "JS", color: "#e5c07b" },
  };
  const m = map[kind] || map.md;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[3px] px-[5px] py-[1px] text-[9px] font-bold tracking-wide font-mono ${className}`}
      style={{
        color: m.color,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${m.color}30`,
        minWidth: 22,
      }}
    >
      {m.label}
    </span>
  );
};

export const FolderIcon = ({ open = true }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <path
      d={
        open
          ? "M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2h9A1.5 1.5 0 0 1 21 8.5V9H4l-1 9V6.5Z"
          : "M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2h9A1.5 1.5 0 0 1 21 8.5v10A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5v-12Z"
      }
      fill="#61afef"
      opacity="0.85"
    />
  </svg>
);

export const ChevronIcon = ({ open = true }) => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    className="shrink-0 transition-transform"
    style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
  >
    <path d="M8 5l8 7-8 7V5z" fill="#5c6370" />
  </svg>
);
