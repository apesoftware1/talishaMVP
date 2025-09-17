import Link from "next/link";
import { BRAND, NAV_LINKS, COLORS } from "@/utils/constants";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded" style={{ backgroundColor: COLORS.constructionOrange }} />
            <span className="text-lg font-semibold" style={{ color: COLORS.steelCharcoal }}>
              {BRAND.name}
            </span>
          </div>
          <p className="mt-4 text-sm text-neutral-600">{BRAND.address}</p>
          <p className="mt-1 text-sm text-neutral-600">{BRAND.phone}</p>
          <p className="mt-1 text-sm text-neutral-600">{BRAND.email}</p>
        </div>

        <nav aria-label="Sitemap" className="grid gap-2">
          <p className="text-sm font-semibold text-neutral-900">Sitemap</p>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-neutral-700 hover:text-neutral-900">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="grid gap-2">
          <p className="text-sm font-semibold text-neutral-900">Connect</p>
          <Link href="#" className="text-sm text-neutral-700 hover:text-neutral-900">LinkedIn</Link>
          <Link href="#" className="text-sm text-neutral-700 hover:text-neutral-900">Facebook</Link>
          <Link href="#" className="text-sm text-neutral-700 hover:text-neutral-900">Instagram</Link>
        </div>

        <div>
          <p className="text-sm font-semibold text-neutral-900">Get a Quote</p>
          <p className="mt-2 text-sm text-neutral-700">Tell us about your project and timelines.</p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold shadow-sm"
            style={{ backgroundColor: COLORS.safetyYellow, color: COLORS.steelCharcoal }}
          >
            Request Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-neutral-200 py-4 text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}


