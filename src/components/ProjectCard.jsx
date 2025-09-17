import Image from "next/image";
import { COLORS } from "@/utils/constants";

export default function ProjectCard({ title, type, image = "/images/project-1.svg" }) {
  return (
    <div className="group rounded-lg border border-neutral-200 overflow-hidden bg-white">
      <div className="relative aspect-[16/10]">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-[1.02] transition-transform" />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: COLORS.constructionOrange }}>
          {type}
        </p>
        <h3 className="mt-1 text-base font-semibold" style={{ color: COLORS.steelCharcoal }}>
          {title}
        </h3>
      </div>
    </div>
  );
}


