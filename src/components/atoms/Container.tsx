import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centers content and keeps the same side margins on every page. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-page px-gutter", className)} {...props} />;
}
