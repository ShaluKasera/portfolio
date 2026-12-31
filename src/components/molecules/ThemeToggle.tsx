"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-muted"
    >
      <FiMoon aria-hidden className="size-4.5 dark:hidden" />
      <FiSun aria-hidden className="hidden size-4.5 dark:block" />
    </button>
  );
}
