"use client";

import { useState } from "react";
import { introClaims } from "./content";

export default function Intro() {
  const [active, setActive] = useState<number | null>(null);

  const bind = (i: number) => ({
    onMouseEnter: () => setActive(i),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(i),
    onBlur: () => setActive(null),
  });

  return (
    <div className="intro">
      <p className="intro-text">
        {introClaims.map((claim, i) => (
          <span key={claim.project}>
            <span className={active === i ? "claim is-active" : "claim"}>{claim.text}</span>
            <a
              className="marker"
              href={`#${claim.project}`}
              aria-label={`Source ${i + 1}: ${claim.note}`}
              {...bind(i)}
            >
              [{i + 1}]
            </a>{" "}
          </span>
        ))}
      </p>

      <ol className="notes" aria-label="Sources for the claims above">
        {introClaims.map((claim, i) => (
          <li key={claim.project} className={active === i ? "note is-active" : "note"} {...bind(i)}>
            <span className="note-number">[{i + 1}]</span>
            <a href={`#${claim.project}`}>{claim.note}</a>
          </li>
        ))}
      </ol>
    </div>
  );
}
