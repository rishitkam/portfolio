"use client";

import { useState } from "react";

export default function Code({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const say = (text: string) => {
    setLabel(text);
    setTimeout(() => setLabel("Copy"), 1600);
  };
  return (
    <div className="code">
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            say("Copied");
          } catch {
            say("Copy failed");
          }
        }}
      >
        {label}
      </button>
      <span className="sr" aria-live="polite">{label === "Copy" ? "" : label}</span>
    </div>
  );
}
