"use client";

import Link from "next/link";
import { Droplets, Flower2, Sparkles, Waves, Sun } from "lucide-react";
import { SERVICE_PILLARS, PillarSlug } from "@/src/data/spaData";
import { useLanguage } from "@/src/context/LanguageContext";
import { useBranch } from "@/src/context/BranchContext";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Button } from "@/src/components/ui/Button";

const PILLAR_ICONS: Record<PillarSlug, React.ReactNode> = {
  hammam: <Droplets className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  massage: <Flower2 className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  headspa: <Sparkles className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  piscine: <Waves className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  yoga: <Sun className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
};

export function FeaturedRituals() {
  const { locale } = useLanguage();
  const { branchId } = useBranch();

  const pillars = SERVICE_PILLARS.filter((p) =>
    p.availableBranches.includes(branchId),
  );

  return (
    <section
      id="services"
      className="relative z-20 mx-auto -mt-20 w-full max-w-6xl px-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {pillars.map((pillar) => (
          <GlassCard
            key={pillar.id}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E5E1]/70">
              {PILLAR_ICONS[pillar.id]}
            </div>

            <h3 className="font-serif text-2xl font-medium text-[#3A2E2B]">
              {locale === "fr" ? pillar.titleFr : pillar.titleEn}
            </h3>

            <p className="mt-2 flex-1 text-xs leading-relaxed text-[#6E5C56]">
              {locale === "fr" ? pillar.shortDescFr : pillar.shortDescEn}
            </p>

            <p className="mt-3 text-xs font-medium tracking-wide text-[#8C6D5A]">
              {locale === "fr" ? "Dès" : "From"}{" "}
              {pillar.startingPriceDzd.toLocaleString()} DA
            </p>

            <Link href={`/rituals/${pillar.id}`} className="mt-4 inline-block">
              <Button className="px-5 py-2 text-xs">
                {locale === "fr" ? "En savoir plus" : "Learn more"}
              </Button>
            </Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
