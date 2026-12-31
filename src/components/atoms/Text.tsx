import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const sizes = {
  lead: "text-lead",
  body: "text-body",
  small: "text-small",
};

interface TextProps extends ComponentProps<"p"> {
  size?: keyof typeof sizes;
  muted?: boolean;
}

export function Text({ size = "body", muted = false, className, ...props }: TextProps) {
  return (
    <p className={cn("max-w-copy", sizes[size], muted && "text-ink-muted", className)} {...props} />
  );
}
