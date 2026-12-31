import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "flex flex-col justify-between gap-6 rounded-card border border-line bg-surface p-6",
        className,
      )}
    >
      <blockquote className="text-pretty">{testimonial.quote}</blockquote>
      <figcaption>
        <span className="block text-small font-medium">{testimonial.name}</span>
        <span className="text-small text-ink-muted">{testimonial.title}</span>
      </figcaption>
    </figure>
  );
}
