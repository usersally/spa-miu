"use client";

import Link from "next/link";
import { Sparkles, Droplets, Flower2 } from "lucide-react";
import { Rituals } from "@/src/data/spaData";
import { useLanguage } from "@/src/context/LanguageContext";
import { useBranch } from "@/src/context/BranchContext";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Button } from "@/src/components/ui/Button";
import { Ritual } from "@/src/types";

const CATEGORY_ICONS: Record<Ritual["category"], React.ReactNode> = {
  massage: <Flower2 className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  hammam: <Droplets className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  skincare: <Sparkles className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
  wellness: <Flower2 className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
};

export function FeaturedRituals({}: {
  onSelectRitual?: (ritualId: string) => void;
}) {
  const { locale } = useLanguage();
  const { branchId } = useBranch();

  const featured = Rituals.filter(
    (ritual) => ritual.featured && ritual.availableBranches.includes(branchId),
  ).slice(0, 3);

  return (
    <section
      id="services"
      className="relative z-20 mx-auto -mt-20 w-full max-w-5xl px-6"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {featured.map((ritual) => (
          <GlassCard
            key={ritual.id}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E5E1]/70">
              {CATEGORY_ICONS[ritual.category]}
            </div>

            <h3 className="font-serif text-2xl font-medium text-[#3A2E2B]">
              {ritual.title}
            </h3>

            <p className="mt-2 flex-1 text-xs leading-relaxed text-[#6E5C56] sm:text-sm">
              {ritual.shortDescription}
            </p>

            <p className="mt-3 text-xs font-medium tracking-wide text-[#8C6D5A]">
              {ritual.durationMinutes} min • {ritual.priceDzd.toLocaleString()}{" "}
              DZD
            </p>

            <Link href={`/rituals/${ritual.id}`} className="mt-4 inline-block">
              <Button className="px-6 py-2 text-xs sm:text-sm">
                {locale === "fr" ? "En savoir plus" : "Learn more"}
              </Button>
            </Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
