"use client";

import { useState, type ReactNode } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { cn } from "@/lib/utils";

/**
 * An endless row. Pauses on hover, on keyboard focus and with its button.
 * With reduced motion it becomes a normal row that scrolls by hand.
 */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="group overflow-hidden py-2 motion-reduce:overflow-x-auto"
      >
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] group-focus:[animation-play-state:paused]",
            paused && "[animation-play-state:paused]",
          )}
        >
          <div className="flex shrink-0">{children}</div>
          {/* A copy that fills the gap while the row loops */}
          <div className="flex shrink-0 motion-reduce:hidden" aria-hidden="true" inert>
            {children}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-3 max-w-page px-gutter motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="inline-flex min-h-11 items-center gap-2 text-small font-medium text-ink-muted hover:text-ink"
        >
          {paused ? <FiPlay aria-hidden /> : <FiPause aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
