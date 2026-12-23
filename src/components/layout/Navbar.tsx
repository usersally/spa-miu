"use client";

import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";
import { BranchSwitcher } from "./BranchSwitcher";
import { Button } from "@/src/components/ui/Button";

export function Navbar({ onBookClick }: { onBookClick?: () => void }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-amber-50/20 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col leading-none text-white">
          <span className="font-serif text-2xl font-semibold tracking-wide">
            SM
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/80">
            Spa Miu
          </span>
        </Link>

        {/* Center Links (Hidden on small mobile screens) */}
        <div className="hidden items-center gap-7 text-sm text-white/90 md:flex">
          <Link href="#services" className="hover:text-white transition-colors">
            {t.nav.services}
          </Link>
          <Link href="#about" className="hover:text-white transition-colors">
            {t.nav.about}
          </Link>
          <Link href="#gallery" className="hover:text-white transition-colors">
            {t.nav.gallery}
          </Link>
          <Link href="#contact" className="hover:text-white transition-colors">
            {t.nav.contact}
          </Link>
        </div>

        {/* Right Controls: Branch + Language + CTA */}
        <div className="flex items-center gap-3">
          <BranchSwitcher />

          {/* Language Toggle */}
          <button
            onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
            className="rounded-full border border-white/40 bg-white/20 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>

          <Button onClick={onBookClick} className="hidden sm:inline-flex">
            {t.nav.bookNow}
          </Button>
        </div>
      </nav>
    </header>
  );
}
