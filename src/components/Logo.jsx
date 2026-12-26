import { personal } from "../data.js";

export default function Logo({ className = "logo", home = "" }) {
  return (
    <a className={className} href={`${home}#home`} aria-label={`${personal.name}, back to top`}>
      <span className="logo__mark" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path
            d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {personal.shortName}
    </a>
  );
}
