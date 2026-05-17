"use client";

import { useLocale } from "@/lib/i18n/context";

export function SiteFooter() {
  const { t } = useLocale();
  return (
    <footer className="border-t py-6 text-center text-xs text-muted-foreground">
      {t.footer.builtFor}{" "}
      <span className="font-mono">
        Claude Certified Architect – Foundations
      </span>
      . {t.footer.notAffiliated}
    </footer>
  );
}
