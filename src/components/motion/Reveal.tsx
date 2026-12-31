"use client";

import * as m from "motion/react-client";
import type { ReactNode } from "react";
import { fadeUp, inViewOnce } from "@/lib/motion";

interface MotionBlockProps {
  children: ReactNode;
  className?: string;
}

/** Fades its content up the first time it scrolls into view. */
export function Reveal({ children, className }: MotionBlockProps) {
  return (
    <m.div
      data-reveal
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
    >
      {children}
    </m.div>
  );
}
