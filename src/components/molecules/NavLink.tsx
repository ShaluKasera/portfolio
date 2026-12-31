"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A menu link that marks itself when its page, or a page below it, is open. */
export function NavLink({ className, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const href = String(props.href);
  const isCurrent = pathname === href;
  const isActive = isCurrent || pathname.startsWith(`${href}/`);

  return (
    <Link
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center px-3 text-small font-medium text-ink-muted transition-colors hover:text-ink",
        isActive && "text-ink",
        className,
      )}
      {...props}
    />
  );
}
