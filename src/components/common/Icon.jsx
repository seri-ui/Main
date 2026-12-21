import React from "react";

const icons = {
  play: { paths: ["M9 6l10 6-10 6V6Z"] },
  pause: { paths: ["M9 6v12m6-12v12"] },
  scroll: { paths: ["M12 3v17m-6-6 6 6 6-6"] },
  replay: { paths: ["M3 12a9 9 0 1 1 3 6.7M3 12V5m0 7h7"] },
  right: { paths: ["M8 5l8 7-8 7"] },
  "chevron-down": { paths: ["m6 9 6 6 6-6"] },
  "button-arrow": {
    viewBox: "0 0 16 16",
    strokeWidth: 1.25,
    paths: ["M6 12L10 8L6 4"],
  },
  ship: {
    paths: [
      "M3 21c1.5 0 2.5-.5 3-1.5.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5c.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5c.5 1 1.5 1.5 3 1.5",
      "m5 19-2-5 9-4 9 4-2 5M6 12.5V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4.5M10 6V3h4v3",
    ],
  },
};

export default function Icon({ name, size = 20 }) {
  const { paths, viewBox = "0 0 24 24", strokeWidth = 1.5 } = icons[name] ?? icons.right;

  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none"
      stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {paths.map(path => <path key={path} d={path} />)}
    </svg>
  );
}
