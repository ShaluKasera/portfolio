import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface TextLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
}

/** An underlined link for use in or beside text. */
export function TextLink({ href, className, ...props }: TextLinkProps) {
  const styles = cn(
    "font-medium text-accent underline decoration-accent/35 decoration-2 underline-offset-4",
    "transition-colors hover:decoration-accent",
    className,
  );
  if (href.startsWith("/")) return <Link href={href} className={styles} {...props} />;
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className={styles} {...newTab} {...props} />;
}
