"use client";

import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Compass } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useBranch } from "@/src/context/BranchContext";
import { GlassCard } from "@/src/components/ui/GlassCard";

export function AboutSection() {
  const { locale, t } = useLanguage();
  const { branch } = useBranch();

  const pillars = [
    {
      title: locale === "fr" ? "Savoir-Faire Asiatique" : "Asian Craftsmanship",
      description:
        locale === "fr"
          ? "Protocoles inspirés de la médecine traditionnelle chinoise pour libérer les tensions profondes."
          : "Protocols inspired by traditional Chinese bodywork to release deep-seated tension.",
      icon: <Compass className="h-5 w-5 stroke-[1.4] text-[#8C6D5A]" />,
    },
    {
      title: locale === "fr" ? "Écrin Feutré" : "Refined Sanctuary",
      description:
        locale === "fr"
          ? "Cabines privatives, lumière chaude et acoustique apaisante à Chéraga comme à Bir El Djir."
          : "Private suites, warm lighting, and calm acoustics across both Algiers and Oran.",
      icon: <Sparkles className="h-5 w-5 stroke-[1.4] text-[#8C6D5A]" />,
    },
    {
      title: locale === "fr" ? "Hygiène & Précision" : "Clinical Care",
      description:
        locale === "fr"
          ? "Huiles botaniques sélectionnées, linge stérilisé et attention personnalisée à chaque visite."
          : "Curated botanical oils, fresh linens, and tailored pacing for every appointment.",
      icon: <ShieldCheck className="h-5 w-5 stroke-[1.4] text-[#8C6D5A]" />,
    },
  ];

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
          {branch.name}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A2E2B] sm:text-4xl">
          {t.nav.about}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#6E5C56] sm:text-base">
          {locale === "fr"
            ? "Spa Miu réunit rituels thermaux, massages ciblés et soins du visage dans une atmosphère champagne et rose doré pensée pour ralentir."
            : "Spa Miu brings together thermal circuits, targeted bodywork, and facial rituals inside a champagne and rose-gold sanctuary built for unhurried recovery."}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {pillars.map((pillar) => (
          <GlassCard key={pillar.title} className="text-left">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E5E1]/75">
              {pillar.icon}
            </div>
            <h3 className="font-serif text-xl font-medium text-[#3A2E2B]">
              {pillar.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#6E5C56] sm:text-sm">
              {pillar.description}
            </p>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6D5A]">
                {locale === "fr" ? "Accès & Horaires" : "Access & Hours"}
              </p>
              <p className="mt-1 text-sm text-[#3A2E2B]">
                {locale === "fr"
                  ? "Spa réservé aux femmes. À partir de 15h30 et jusqu’à 23h, l’espace est mixte (hommes et femmes)."
                  : "Women-only spa earlier in the day; mixed access (men & women) from 3:30 PM to 11:00 PM."}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
