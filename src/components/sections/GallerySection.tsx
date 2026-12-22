"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/src/context/LanguageContext";

const GALLERY_ITEMS = [
  {
    id: "suite",
    titleFr: "Suite Privée",
    titleEn: "Private Suite",
    url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-2",
  },
  {
    id: "hammam",
    titleFr: "Rituel Vapeur",
    titleEn: "Steam Ritual",
    url: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
    span: "md:col-span-1",
  },
  {
    id: "oils",
    titleFr: "Élixir Botanique",
    titleEn: "Botanical Elixir",
    url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80",
    span: "md:col-span-1",
  },
  {
    id: "lounge",
    titleFr: "Salon de Repos",
    titleEn: "Tea Lounge",
    url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-2",
  },
];

export function GallerySection() {
  const { locale, t } = useLanguage();

  return (
    <section id="gallery" className="mx-auto max-w-5xl px-6 pt-24 w-full">
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8C6D5A]">
          {locale === "fr" ? "Atmosphère" : "Visual Diary"}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#3A2E2B] sm:text-4xl">
          {t.nav.gallery}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {GALLERY_ITEMS.map((item, index) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className={`group relative h-64 overflow-hidden rounded-[24px] border border-white/75 bg-white/40 shadow-sm ${item.span}`}
          >
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${item.url}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A1D18]/65 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-5 font-serif text-xl text-white">
              {locale === "fr" ? item.titleFr : item.titleEn}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
