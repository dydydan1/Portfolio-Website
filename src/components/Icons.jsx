import { techIconPaths } from "../techIcons.js";

function Svg({ size = 16, viewBox = "0 0 16 16", children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ArrowUpRight({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M5 11 11 5M11 5H5.5M11 5v5.5" {...stroke} />
    </Svg>
  );
}

export function ArrowRight({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M3 8h9.5M8.5 4l4 4-4 4" {...stroke} />
    </Svg>
  );
}

export function Menu({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M2.5 5h11M2.5 11h11" {...stroke} />
    </Svg>
  );
}

export function Close({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M4 4l8 8M12 4l-8 8" {...stroke} />
    </Svg>
  );
}

export function Mail({ size = 18 }) {
  return (
    <Svg size={size}>
      <rect x="2" y="3.5" width="12" height="9" rx="2" {...stroke} strokeWidth="1.4" />
      <path d="m2.5 4.5 5.5 4 5.5-4" {...stroke} strokeWidth="1.4" />
    </Svg>
  );
}

export function MapPin({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14Z" {...stroke} strokeWidth="1.4" />
      <circle cx="8" cy="6.5" r="1.6" {...stroke} strokeWidth="1.4" />
    </Svg>
  );
}

export function Clock({ size = 18 }) {
  return (
    <Svg size={size}>
      <circle cx="8" cy="8" r="6" {...stroke} strokeWidth="1.4" />
      <path d="M8 4.8V8l2.2 1.4" {...stroke} strokeWidth="1.4" />
    </Svg>
  );
}

// Generic glyphs for tools that Simple Icons does not ship.
const genericGlyphs = {
  aws: (
    <path
      d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.75 4.75 0 0 1-.25 9.5H7Z"
      {...stroke}
    />
  ),
  chatgpt: (
    <path
      d="M20 11.5c0 4.14-3.58 7.5-8 7.5-1.1 0-2.15-.2-3.1-.58L4 20l1.4-3.6A7.18 7.18 0 0 1 4 11.5C4 7.36 7.58 4 12 4s8 3.36 8 7.5Z M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"
      {...stroke}
    />
  ),
};

export function TechIcon({ name, size = 20 }) {
  const path = techIconPaths[name];
  if (path) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={path} fill="currentColor" />
      </svg>
    );
  }
  return (
    <Svg size={size} viewBox="0 0 24 24">
      {genericGlyphs[name]}
    </Svg>
  );
}
