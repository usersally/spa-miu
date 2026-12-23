"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Check, Clock } from "lucide-react";
import { SERVICE_PILLARS, PillarSlug } from "@/src/data/spaData";
import { useLanguage } from "@/src/context/LanguageContext";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { BookingDrawer } from "@/src/components/booking/BookingDrawer";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Button } from "@/src/components/ui/Button";

function RitualDetailContent() {
  const params = useParams();
  const slug = params?.id as PillarSlug;
  const { locale } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const pillar = SERVICE_PILLARS.find((p) => p.id === slug);

  if (!pillar) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F3] px-6 text-center text-[#3A2E2B]">
        <h1 className="font-serif text-3xl">
          {locale === "fr" ? "Service introuvable" : "Service not found"}
        </h1>
        <Link href="/" className="mt-6">
          <Button>
            {locale === "fr" ? "Retour à l'accueil" : "Back to Home"}
          </Button>
        </Link>
      </main>
    );
  }

  const openBookingForOption = (optionId: string) => {
    setSelectedOptionId(optionId);
    setDrawerOpen(true);
  };

  const schedule = locale === "fr" ? pillar.scheduleFr : pillar.scheduleEn;
  const policyNote =
    locale === "fr" ? pillar.policyNoteFr : pillar.policyNoteEn;

  return (
    <main className="relative flex min-h-screen flex-col bg-[#FAF6F3] text-[#3A2E2B]">
      <Navbar
        onBookClick={() => {
          setSelectedOptionId(pillar.options[0]?.id ?? pillar.id);
          setDrawerOpen(true);
        }}
      />

      <section className="mx-auto w-full max-w-5xl flex-1 px-6 pt-32 pb-16">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#8C6D5A] transition hover:text-[#3A2E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "fr" ? "Retour aux services" : "Back to services"}
        </Link>

        <div className="mt-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
            Spa Miu
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
            {locale === "fr" ? pillar.titleFr : pillar.titleEn}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#6E5C56]">
            {locale === "fr" ? pillar.descriptionFr : pillar.descriptionEn}
          </p>

          {policyNote && (
            <p className="mt-4 inline-block rounded-2xl border border-[#D9B89C]/60 bg-white/70 px-4 py-2.5 text-xs font-medium text-[#3A2E2B]">
              {policyNote}
            </p>
          )}

          {/* Packs & Tarifs — each with its own reservation button */}
          <div className="mt-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium">
              {locale === "fr" ? "Packs & Tarifs" : "Packs & Pricing"}
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {pillar.options.map((opt) => {
                const includes =
                  locale === "fr" ? opt.includesFr : opt.includesEn;

                return (
                  <GlassCard key={opt.id} className="flex flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl font-medium">
                          {locale === "fr" ? opt.labelFr : opt.labelEn}
                        </h3>
                        {opt.durationLabel && (
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C6D5A]">
                            <Clock className="h-3.5 w-3.5" />
                            {opt.durationLabel}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-serif text-2xl font-medium text-[#3A2E2B]">
                        {opt.priceDzd.toLocaleString()} DA
                      </span>
                    </div>

                    {includes && includes.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#6E5C56] sm:text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B5A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto pt-5">
                      <Button
                        onClick={() => openBookingForOption(opt.id)}
                        className="w-full py-2.5"
                      >
                        {locale === "fr"
                          ? "Réserver ce pack"
                          : "Book this pack"}
                      </Button>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>

          {/* Horaires (especially Yoga) */}
          {schedule && schedule.length > 0 && (
            <GlassCard className="mt-8 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D5A]">
                <Calendar className="h-4 w-4" />
                <span>
                  {locale === "fr" ? "Horaires des cours" : "Class Schedule"}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#3A2E2B]">
                {schedule.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </GlassCard>
          )}
        </div>
      </section>

      <Footer
        onBookClick={() => {
          setSelectedOptionId(pillar.options[0]?.id ?? pillar.id);
          setDrawerOpen(true);
        }}
      />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialRitualId={selectedOptionId}
      />
    </main>
  );
}

export default function RitualDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF6F3] text-sm text-[#8C6D5A]">
          Loading...
        </div>
      }
    >
      <RitualDetailContent />
    </Suspense>
  );
}
