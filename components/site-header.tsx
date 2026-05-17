import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/practice", label: "Practice" },
  { href: "/exam", label: "Exam" },
  { href: "/drill", label: "Drill" },
  { href: "/browse", label: "Browse" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/resources", label: "Resources" },
];

export function SiteHeader() {
  return (
    <header className="border-b sticky top-0 z-30 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="font-mono text-xs tracking-tight rounded bg-foreground text-background px-1.5 py-0.5">
            CCA-F
          </span>
          <span className="text-sm">Mock Exam</span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
