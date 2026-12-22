"use client";

import { Flower2, Droplets, Sparkles, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { GlassCard } from "@/src/components/ui/GlassCard";

export function ServicesGrid() {
  const { locale } = useLanguage();

  const heading = locale === "fr" ? "Nos Soins" : "Our Spa Services";

  const items = [
    {
      id: "massage",
      label: locale === "fr" ? "Massages" : "Massages",
      icon: <Flower2 className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
    },
    {
      id: "hammam",
      label: locale === "fr" ? "Hammam & Jacuzzi" : "Hammam & Jacuzzi",
      icon: <Droplets className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
    },
    {
      id: "skincare",
      label: locale === "fr" ? "Soins Visage" : "Facial Care",
      icon: <Sparkles className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
    },
    {
      id: "wellness",
      label: locale === "fr" ? "Yoga & Détente" : "Yoga & Wellness",
      icon: <HeartHandshake className="h-7 w-7 stroke-[1.25] text-[#8C6D5A]" />,
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 pt-20">
      <h2 className="text-center font-serif text-3xl font-medium text-[#3A2E2B] sm:text-4xl">
        {heading}
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map((item) => (
          <GlassCard
            key={item.id}
            className="flex flex-col items-center justify-center py-7 text-center"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E5E1]/60">
              {item.icon}
            </div>
            <span className="text-xs font-medium text-[#3A2E2B] sm:text-sm">
              {item.label}
            </span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
