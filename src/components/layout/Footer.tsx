"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { useBranch } from "@/src/context/BranchContext";
import { useLanguage } from "@/src/context/LanguageContext";
import { BranchSwitcher } from "./BranchSwitcher";
import { Button } from "@/src/components/ui/Button";

export function Footer({ onBookClick }: { onBookClick?: () => void }) {
  const { branch } = useBranch();
  const { locale, t } = useLanguage();

  return (
    <footer
      id="contact"
      className="mt-auto mb-0 w-full border-t border-white/80 bg-gradient-to-r from-[#E8C99B]/45 via-[#FAF6F3]/95 to-[#EBB6B2]/45 text-[#3A2E2B] shadow-[0_-10px_35px_rgba(58,46,43,0.06)] backdrop-blur-xl"
    >
      <div className="mx-auto max-w-5xl px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-wide">
              Spa Miu
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#8C6D5A]">
              {branch.name}
            </p>
            <div className="mt-4">
              <BranchSwitcher />
            </div>
          </div>

          <div className="space-y-3 text-sm text-[#6E5C56]">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D5A]" />
              <span>{branch.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#8C6D5A]" />
              <span>{branch.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#8C6D5A]" />
              <span>
                {locale === "fr"
                  ? "Tous les jours • 10:00 – 20:30"
                  : "Daily • 10:00 AM – 8:30 PM"}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:items-end">
            <p className="text-xs leading-relaxed text-[#6E5C56] md:text-right">
              {locale === "fr"
                ? "Réservation conseillée pour les créneaux duo et week-end."
                : "Advance booking recommended for duo suites and weekend slots."}
            </p>
            <Button onClick={onBookClick}>{t.nav.bookNow}</Button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#3A2E2B]/12 pt-5 text-xs text-[#6E5C56] sm:flex-row">
          <span>© 2026 Spa Miu.</span>{" "}
          <span>{locale === "fr" ? "Alger & Oran" : "Algiers & Oran"}</span>
        </div>
      </div>
    </footer>
  );
}
