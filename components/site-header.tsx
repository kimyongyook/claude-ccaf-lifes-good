"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/context";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const { t } = useLocale();

  const NAV = [
    { href: "/practice", label: t.nav.practice },
    { href: "/exam", label: t.nav.exam },
    { href: "/drill", label: t.nav.drill },
    { href: "/browse", label: t.nav.browse },
    { href: "/roadmap", label: t.nav.roadmap },
    { href: "/resources", label: t.nav.resources },
  ];

  return (
    <header className="border-b sticky top-0 z-30 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="font-mono text-xs tracking-tight rounded bg-foreground text-background px-1.5 py-0.5">
            CCA-F
          </span>
          <span className="text-sm hidden sm:inline">Mock Exam</span>
        </Link>
        <nav className="flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-2 flex items-center gap-1.5">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
