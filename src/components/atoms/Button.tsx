import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line text-ink hover:border-line-strong hover:bg-surface",
};

type Variant = keyof typeof variants;

function buttonStyles(variant: Variant, className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 py-2 text-small font-medium",
    "transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}

interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
}

/** A link that looks like a button. External links open in a new tab. */
export function ButtonLink({ href, variant = "primary", className, ...props }: ButtonLinkProps) {
  const styles = buttonStyles(variant, className);
  if (href.startsWith("/")) {
    return <Link href={href} className={styles} {...props} />;
  }
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className={styles} {...newTab} {...props} />;
}
