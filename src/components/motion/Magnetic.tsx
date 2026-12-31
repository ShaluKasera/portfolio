"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { transitions } from "@/lib/motion";

const PULL = 0.22;

/** Pulls its content gently toward the mouse. Does nothing on touch screens. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, transitions.spring);
  const springY = useSpring(y, transitions.spring);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * PULL);
    y.set((event.clientY - box.top - box.height / 2) * PULL);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="inline-block" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.div style={{ x: springX, y: springY }}>{children}</motion.div>
    </div>
  );
}
