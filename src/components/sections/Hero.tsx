"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/src/context/LanguageContext";
import { useBranch } from "@/src/context/BranchContext";
import { Button } from "@/src/components/ui/Button";

export function Hero({ onBookClick }: { onBookClick?: () => void }) {
  const { t } = useLanguage();
  const { branch } = useBranch();

  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#3A2E2B]">
      {/* Rose-Gold & Champagne Spa Background */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-105 contrast-105 saturate-125"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1800&q=80')",
        }}
      />

      {/* Gold & Pink-Gold Sheen Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3B231E]/55 via-[#B77965]/30 to-[#FAF6F3]/90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(244,194,174,0.35),rgba(212,175,55,0.14)_45%,transparent_75%)]" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-3xl px-6 pt-24 pb-28 text-center text-white"
      >
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#EED6C4]">
          {branch.name}
        </p>

        <h1 className="font-serif text-4xl font-medium leading-tight sm:text-6xl">
          <span className="block bg-gradient-to-r from-[#F3D5A5] via-[#E5BE84] to-[#C89B5A] bg-clip-text text-transparent drop-shadow-[0_1px_12px_rgba(229,190,132,0.25)]">
            {t.hero.title.split("&")[0].trim()}
          </span>
          {t.hero.title.includes("&") && (
            <span className="mt-1 block text-white">
              &amp; {t.hero.title.split("&").slice(1).join("&").trim()}
            </span>
          )}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          {t.hero.subtitle}
        </p>

        <div className="mt-8 flex justify-center">
          <Button
            onClick={onBookClick}
            className="px-8 py-3 text-sm sm:text-base"
          >
            {t.hero.cta}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
