"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Sparkles, Check } from "lucide-react";
import { Rituals } from "@/src/data/spaData";
import { useLanguage } from "@/src/context/LanguageContext";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { BookingDrawer } from "@/src/components/booking/BookingDrawer";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Button } from "@/src/components/ui/Button";

function RitualDetailContent() {
  const params = useParams();
  const ritualId = params?.id as string;
  const { locale } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const ritual = Rituals.find((r) => r.id === ritualId);

  if (!ritual) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F3] px-6 text-center text-[#3A2E2B]">
        <h1 className="font-serif text-3xl">
          {locale === "fr" ? "Rituel introuvable" : "Ritual not found"}
        </h1>
        <Link href="/" className="mt-6">
          <Button>
            {locale === "fr" ? "Retour à l'accueil" : "Back to Home"}
          </Button>
        </Link>
      </main>
    );
  }

  const highlights =
    locale === "fr"
      ? [
          "Accueil personnalisé et diagnostic rapide de vos tensions",
          "Huiles botaniques tièdes et cabine privée insonorisée",
          "Temps de repos avec infusion au salon après le soin",
        ]
      : [
          "Personalized welcome and brief tension consultation",
          "Warm botanical oils in a quiet, private suite",
          "Unrushed herbal tea ritual in our lounge after treatment",
        ];

  return (
    <main className="relative flex min-h-screen flex-col bg-[#FAF6F3] text-[#3A2E2B]">
      <Navbar onBookClick={() => setDrawerOpen(true)} />

      <section className="mx-auto w-full max-w-5xl flex-1 px-6 pt-32 pb-16">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#8C6D5A] transition hover:text-[#3A2E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "fr" ? "Retour aux soins" : "Back to rituals"}
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Left: Service Details */}
          <div className="md:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
              Spa Miu Signature
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              {ritual.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#6E5C56]">
              {ritual.description ?? ritual.shortDescription}
            </p>

            <div className="mt-8 space-y-3">
              <h2 className="font-serif text-2xl font-medium">
                {locale === "fr" ? "Ce qui est inclus" : "What’s Included"}
              </h2>
              <ul className="space-y-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#6E5C56]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B5A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Frosted Glass Summary & Booking Card */}
          <div className="md:col-span-5">
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C6D5A]">
                <Sparkles className="h-4 w-4" />
                <span>
                  {locale === "fr" ? "Détails du soin" : "Treatment Details"}
                </span>
              </div>

              <div className="mt-5 space-y-4 border-y border-[#3A2E2B]/10 py-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#6E5C56]">
                    <Clock className="h-4 w-4 text-[#8C6D5A]" />
                    {locale === "fr" ? "Durée" : "Duration"}
                  </span>
                  <span className="font-medium">
                    {ritual.durationMinutes} min
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#6E5C56]">
                    <MapPin className="h-4 w-4 text-[#8C6D5A]" />
                    {locale === "fr" ? "Disponible à" : "Available at"}
                  </span>
                  <span className="font-medium capitalize">
                    {ritual.availableBranches.join(" & ")}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-[#6E5C56]">
                  {locale === "fr" ? "Tarif" : "Price"}
                </span>
                <span className="font-serif text-3xl font-medium text-[#3A2E2B]">
                  {ritual.priceDzd.toLocaleString()} DZD
                </span>
              </div>

              <Button
                onClick={() => setDrawerOpen(true)}
                className="mt-6 w-full py-3"
              >
                {locale === "fr" ? "Réserver ce rituel" : "Book This Ritual"}
              </Button>
            </GlassCard>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setDrawerOpen(true)} />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialRitualId={ritual.id}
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
