import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const sizes = {
  display: "text-display font-semibold",
  title: "text-title font-semibold",
  heading: "text-heading font-medium",
};

interface HeadingProps extends ComponentProps<"h2"> {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
}

/** `as` sets the document level, `size` sets the look. They are independent. */
export function Heading({ as: Tag = "h2", size = "title", className, ...props }: HeadingProps) {
  return <Tag className={cn("font-display", sizes[size], className)} {...props} />;
}
