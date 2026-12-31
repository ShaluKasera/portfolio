import type { Transition, Variants } from "motion/react";

/** Shared timings for every JavaScript-driven animation. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const transitions = {
  reveal: { duration: 0.7, ease },
  layout: { duration: 0.45, ease },
  spring: { type: "spring", stiffness: 220, damping: 18, mass: 0.4 },
} satisfies Record<string, Transition>;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.reveal },
};

/** Animate once, slightly after the element enters the screen. */
export const inViewOnce = { once: true, margin: "0px 0px -80px 0px" } as const;
