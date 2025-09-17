import Image from "next/image";
import { TRUST_BADGES } from "@/utils/constants";

export default function LogoGrid() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center">
        {TRUST_BADGES.map((b, idx) => (
          <div key={idx} className="relative h-10 w-full">
            <Image src={b.src} alt={b.name} fill className="object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}


