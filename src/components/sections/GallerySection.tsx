"use client";

import Image from "next/image";
import { useLanguage } from "@/src/context/LanguageContext";

interface SkincareHabit {
  step: string;
  titleFr: string;
  titleEn: string;
  descFr: string;
  descEn: string;
  image: string;
  altFr: string;
  altEn: string;
}

const SKINCARE_HABITS: SkincareHabit[] = [
  {
    step: "01",
    titleFr: "Écran solaire quotidien",
    titleEn: "Daily SPF",
    descFr: "Protège la peau des UV et limite l’inflammation post-bouton.",
    descEn: "Shields skin from UV rays and reduces post-blemish inflammation.",
    image: "/images/ecranSolaire.jpeg",
    altFr: "Application d’écran solaire sur le visage",
    altEn: "Applying daily sunscreen",
  },
  {
    step: "02",
    titleFr: "Hydratation régulière",
    titleEn: "Stay Hydrated",
    descFr: "Maintient la barrière cutanée souple et bien équilibrée.",
    descEn: "Keeps the skin barrier supple and properly balanced.",
    image: "/images/hydratation.jpeg",
    altFr: "Verre d’eau et soin hydratant",
    altEn: "Hydration and skincare routine",
  },
  {
    step: "03",
    titleFr: "Soins non comédogènes",
    titleEn: "Non-Comedogenic Care",
    descFr: "Privilégiez des textures légères qui n’obstruent pas les pores.",
    descEn: "Choose lightweight formulas that won’t clog pores.",
    image: "/images/serume.jpeg",
    altFr: "Texture légère de sérum ou crème",
    altEn: "Lightweight serum texture",
  },
  {
    step: "04",
    titleFr: "Ne pas toucher les boutons",
    titleEn: "Hands Off Blemishes",
    descFr: "Évite les bactéries, les cicatrices et les poussées localisées.",
    descEn: "Prevents bacteria transfer, scarring, and worse flare-ups.",
    image: "/images/buttons.jpeg",
    altFr: "Soin doux du visage sans friction",
    altEn: "Gentle, hands-off facial care",
  },
  {
    step: "05",
    titleFr: "Éviter le sur-nettoyage",
    titleEn: "Don’t Over-Wash",
    descFr: "Un lavage excessif irrite l’épiderme et relance le sébum.",
    descEn: "Over-cleansing strips the skin and triggers rebound oil.",
    image: "/images/wash.jpeg",
    altFr: "Nettoyage doux du visage",
    altEn: "Gentle facial cleansing",
  },
];

const SPA_GALLERY_ITEMS = [
  {
    src: "/images/suite.jpeg",
    titleFr: "Suite Privée",
    titleEn: "Private Suite",
    altFr: "Suite de soin Spa Miu",
    altEn: "Spa Miu treatment suite",
  },
  {
    src: "/images/ritual.jpeg",
    titleFr: "Rituel Signature",
    titleEn: "Signature Ritual",
    altFr: "Rituel de soin Spa Miu",
    altEn: "Spa Miu signature ritual",
  },
  {
    src: "/images/tea.jpeg",
    titleFr: "Salon de Thé",
    titleEn: "Tea Lounge",
    altFr: "Salon de thé et infusion Spa Miu",
    altEn: "Spa Miu tea lounge",
  },
];

export function SpaSpacesGallery() {
  const { locale } = useLanguage();

  return (
    <div className="rounded-[28px] border border-white/80 bg-[#FAF6F3]/80 p-6 backdrop-blur-md sm:p-8">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
          {locale === "fr" ? "L’Univers Spa Miu" : "Inside Spa Miu"}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#3A2E2B] sm:text-3xl">
          {locale === "fr"
            ? "Suites, Rituels & Salon de Thé"
            : "Suites, Rituals & Tea Lounge"}
        </h3>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {SPA_GALLERY_ITEMS.map((item) => (
          <figure
            key={item.src}
            className="group overflow-hidden rounded-3xl border border-white/85 bg-white/75 shadow-[0_12px_32px_rgba(58,46,43,0.06)]"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={item.src}
                alt={locale === "fr" ? item.altFr : item.altEn}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-center font-serif text-lg text-[#3A2E2B]">
              {locale === "fr" ? item.titleFr : item.titleEn}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function SkincareHabitsGrid() {
  const { locale } = useLanguage();

  const renderTextCard = (habit: SkincareHabit) => (
    <div
      key={`card-${habit.step}`}
      className="flex h-full min-h-55 flex-col justify-center rounded-3xl border border-white/85 bg-white/85 p-6 text-left shadow-[0_12px_32px_rgba(58,46,43,0.06)] backdrop-blur-md"
    >
      <span className="font-serif text-3xl font-medium text-[#3A2E2B]">
        {habit.step}
      </span>
      <h4 className="mt-3 font-serif text-lg font-medium leading-snug text-[#3A2E2B]">
        {locale === "fr" ? habit.titleFr : habit.titleEn}
      </h4>
      <p className="mt-1.5 text-xs leading-relaxed text-[#6E5C56]">
        {locale === "fr" ? habit.descFr : habit.descEn}
      </p>
    </div>
  );

  const renderPhotoTile = (habit: SkincareHabit) => (
    <div
      key={`photo-${habit.step}`}
      className="relative h-full min-h-55 w-full overflow-hidden rounded-3xl border border-white/85 bg-white/60 shadow-[0_12px_32px_rgba(58,46,43,0.06)]"
    >
      <Image
        src={habit.image}
        alt={locale === "fr" ? habit.altFr : habit.altEn}
        fill
        sizes="(max-width: 1024px) 50vw, 25vw"
        className="object-cover"
      />
    </div>
  );

  return (
    <div className="mt-10 rounded-[28px] border border-white/80 bg-[#FAF6F3]/80 p-6 backdrop-blur-md sm:p-8">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
          {locale === "fr" ? "Routine & Prévention" : "Routine & Care"}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#3A2E2B] sm:text-3xl">
          {locale === "fr"
            ? "5 réflexes pour éviter les boutons"
            : "5 Habits for Clearer Skin"}
        </h3>
      </div>

      <div className="mt-7 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Ligne 1 */}
        {renderPhotoTile(SKINCARE_HABITS[0])}
        {renderTextCard(SKINCARE_HABITS[0])}
        {renderPhotoTile(SKINCARE_HABITS[1])}
        {renderTextCard(SKINCARE_HABITS[1])}

        {/* Ligne 2 */}
        {renderTextCard(SKINCARE_HABITS[2])}
        {renderPhotoTile(SKINCARE_HABITS[2])}
        {renderTextCard(SKINCARE_HABITS[3])}
        {renderPhotoTile(SKINCARE_HABITS[3])}

        {/* Ligne 3 */}
        {renderPhotoTile(SKINCARE_HABITS[4])}
        {renderTextCard(SKINCARE_HABITS[4])}
        <div className="flex h-full min-h-55 flex-col justify-center rounded-3xl border border-white/85 bg-linear-to-r from-[#E8C99B]/35 via-white/80 to-[#EBB6B2]/35 p-6 text-left shadow-[0_12px_32px_rgba(58,46,43,0.06)] backdrop-blur-md lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C6D5A]">
            {locale === "fr" ? "Conseil Spa Miu" : "Spa Miu Note"}
          </p>
          <p className="mt-2 font-serif text-2xl font-medium text-[#3A2E2B]">
            {locale === "fr"
              ? "La régularité vaut mieux que l’intensité."
              : "Consistency matters more than intensity."}
          </p>
          <p className="mt-1.5 text-sm text-[#6E5C56]">
            {locale === "fr"
              ? "Associez ces 5 gestes à un soin du visage adapté pour calmer les imperfections durablement."
              : "Pair these 5 habits with a targeted facial ritual for lasting clarity."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="mx-auto w-full max-w-6xl px-6 py-16">
      <SpaSpacesGallery />
      <SkincareHabitsGrid />
    </section>
  );
}
