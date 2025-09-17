import Link from "next/link";
import { COLORS } from "@/utils/constants";

export default function ServiceCard({ title, description, icon, href = "/services" }) {
  return (
    <div className="group rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md">
      <div className="text-2xl" aria-hidden>
        {icon}
      </div>
      <h3 className="mt-3 text-lg font-semibold" style={{ color: COLORS.steelCharcoal }}>
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6" style={{ color: COLORS.slateGray }}>
        {description}
      </p>
      <Link href={href} className="mt-4 inline-flex text-sm font-semibold text-neutral-900">
        Learn more →
      </Link>
    </div>
  );
}


