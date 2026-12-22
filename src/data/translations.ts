export type Locale = "fr" | "en";

export const TRANSLATIONS = {
  en: {
    nav: {
      services: "Services",
      about: "About",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
    },
    hero: {
      title: "Asian Wellness & Spa Experiences",
      subtitle:
        "Traditional Chinese-inspired massages, hammam, and luxury relaxation in Algiers & Oran.",
      cta: "Book Appointment",
    },
    common: {
      learnMore: "Learn More",
      dailyHours: "Daily: 09:00 – 23:00",
    },
  },
  fr: {
    nav: {
      services: "Soins",
      about: "À propos",
      gallery: "Galerie",
      contact: "Contact",
      bookNow: "Réserver",
    },
    hero: {
      title: "Bien-Être Asiatique & Expériences Spa",
      subtitle:
        "Massages inspirés de la médecine chinoise, hammam et détente de luxe à Alger et Oran.",
      cta: "Prendre Rendez-vous",
    },
    common: {
      learnMore: "En savoir plus",
      dailyHours: "Tous les jours : 09h00 – 23h00",
    },
  },
} as const;
