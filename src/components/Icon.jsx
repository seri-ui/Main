import React from "react";

export default function Icon({ name, size = 20 }) {
  const paths = {
    scroll: "M12 3v17m-6-6 6 6 6-6",
    play: "M9 6l10 6-10 6V6Z",
    pause: "M9 6v12m6-12v12",
    replay: "M3 12a9 9 0 1 1 3 6.7M3 12V5m0 7h7",
    right: "M8 5l8 7-8 7",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] || paths.right} />
    </svg>
  );
}
