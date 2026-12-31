import Image from "next/image";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A screenshot inside a plain browser window. Takes the same props as next/image. */
export function BrowserFrame({ className, alt, ...image }: ComponentProps<typeof Image>) {
  return (
    <div className={cn("overflow-hidden rounded-control border border-line bg-bg shadow-card", className)}>
      <div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-line px-3">
        <span className="size-1.5 rounded-full bg-line-strong/50" />
        <span className="size-1.5 rounded-full bg-line-strong/50" />
        <span className="size-1.5 rounded-full bg-line-strong/50" />
      </div>
      <Image alt={alt} className="h-auto w-full" {...image} />
    </div>
  );
}
