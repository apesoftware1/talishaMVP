import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, COLORS, BRAND } from "@/utils/constants";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full bg-white/90 backdrop-blur border-b border-neutral-200 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" aria-label={`${BRAND.name} home`} className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="h-8 w-8"
            role="img"
            aria-hidden="true"
          >
            <rect x="4" y="18" width="40" height="22" rx="2" fill={COLORS.steelCharcoal} />
            <rect x="10" y="12" width="28" height="8" rx="1" fill={COLORS.constructionOrange} />
            <rect x="16" y="6" width="16" height="6" rx="1" fill={COLORS.safetyYellow} />
          </svg>
          <span className="text-xl font-semibold" style={{ color: COLORS.steelCharcoal }}>
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold shadow-sm"
            style={{ backgroundColor: COLORS.safetyYellow, color: COLORS.steelCharcoal }}
          >
            Request Quote
          </Link>
        </nav>

        <button
          aria-label="Toggle navigation"
          className="md:hidden inline-flex items-center justify-center rounded-md border border-neutral-300 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Open menu</span>
          <div className="h-4 w-4 relative">
            <span className="absolute inset-x-0 top-0 h-0.5 bg-neutral-800"></span>
            <span className="absolute inset-x-0 top-1.5 h-0.5 bg-neutral-800"></span>
            <span className="absolute inset-x-0 top-3 h-0.5 bg-neutral-800"></span>
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-4 grid gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-neutral-800"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold shadow-sm"
              style={{ backgroundColor: COLORS.safetyYellow, color: COLORS.steelCharcoal }}
              onClick={() => setOpen(false)}
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


