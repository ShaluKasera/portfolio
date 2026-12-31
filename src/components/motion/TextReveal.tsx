import { cn } from "@/lib/utils";

interface TextRevealProps {
  lines: string[];
  className?: string;
}

/**
 * Slides each line up from behind a mask.
 * Uses CSS only, so headlines appear before any JavaScript has loaded.
 */
export function TextReveal({ lines, className }: TextRevealProps) {
  return lines.map((line, index) => (
    <span key={line} className={cn("-mb-[0.18em] block overflow-hidden pb-[0.18em]", className)}>
      <span className="block animate-line-up" style={{ animationDelay: `${index * 110}ms` }}>
        {line}{" "}
      </span>
    </span>
  ));
}
