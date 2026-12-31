"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Container } from "@/components/atoms/Container";
import { NavLink } from "@/components/molecules/NavLink";
import { ThemeToggle } from "@/components/molecules/ThemeToggle";
import { contactNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          onClick={close}
          className="font-display text-heading font-semibold transition-colors hover:text-accent"
        >
          {siteConfig.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
            {[...mainNav, contactNav].map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="-mr-2.5 grid size-11 place-items-center rounded-control hover:bg-surface-muted sm:hidden"
          >
            {open ? <FiX aria-hidden className="size-6" /> : <FiMenu aria-hidden className="size-6" />}
          </button>
        </div>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-card sm:hidden"
      >
        <Container className="grid py-4">
          {[...mainNav, contactNav].map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              onClick={close}
              className="min-h-12 px-0"
            >
              {item.label}
            </NavLink>
          ))}
        </Container>
      </nav>
    </header>
  );
}
