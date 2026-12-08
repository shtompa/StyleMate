"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const MARQUEE_ITEMS = [
  "OLD MONEY TAILORING",
  "MINIMALIST CAPSULES",
  "SMART CASUAL FORMULAS",
  "URBAN STREETWEAR",
  "FESTIVE HERITAGE EDITS",
  "MONSOON COMMUTE",
  "SEASON 04 LOOKBOOK",
  "OUTFIT-FIRST DISCOVERY",
] as const;

export function EditorialMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative border-y border-[var(--border-obsidian)] bg-[var(--bg-obsidian)] text-[var(--text-obsidian)]"
      aria-label="Editorial style highlights"
    >
      <div className="flex items-center">
        <div className="min-w-0 flex-1 overflow-hidden py-3.5">
          <div
            className="marquee-track flex w-max items-center"
            data-paused={paused ? "true" : "false"}
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                className="flex shrink-0 items-center gap-8 pr-8"
                aria-hidden={dupIndex === 1 ? "true" : undefined}
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${dupIndex}-${item}`}
                    className="inline-flex items-center gap-8 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-obsidian-muted)]"
                  >
                    <span>{item}</span>
                    <span
                      className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-obsidian)]"
                      aria-hidden="true"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="shrink-0 border-l border-[var(--border-obsidian)] bg-[var(--bg-obsidian)] px-4 py-2.5">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-obsidian)] transition-colors hover:text-[var(--accent-obsidian)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-obsidian)]"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
                <span className="sr-only"> style marquee</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
                <span className="sr-only"> style marquee</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
