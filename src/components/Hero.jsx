import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/utils/constants";

export default function Hero({ title, subtitle, ctaHref = "/contact", image = "/images/hero.svg" }) {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24 grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: COLORS.steelCharcoal }}>
            {title}
          </h1>
          <p className="mt-4 text-lg leading-7" style={{ color: COLORS.slateGray }}>
            {subtitle}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link
              href={ctaHref}
              className="inline-flex items-center rounded-md px-6 py-3 text-sm font-semibold shadow-sm"
              style={{ backgroundColor: COLORS.safetyYellow, color: COLORS.steelCharcoal }}
            >
              Request Quote
            </Link>
            <Link href="/projects" className="text-sm font-semibold text-neutral-800">
              View Projects →
            </Link>
          </div>
        </div>
        <div className="relative aspect-[16/10] w-full rounded-lg border border-neutral-200 overflow-hidden bg-[color:var(--concrete)]">
          <Image src={image} alt="Construction site" fill className="object-cover" priority />
        </div>
      </div>
    </section>
  );
}


