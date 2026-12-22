import { Branch, Ritual } from "@/src/types";

export const Branches: Record<"algiers" | "oran", Branch> = {
  algiers: {
    id: "algiers",
    city: "Algiers",
    name: "Spa Miu Asiatique — Chéraga",
    address: "W142, Chéraga 16000, Algiers",
    hours: "Daily: 09:00 – 23:00",
    phone: "+213 550 00 00 01", // Placeholder for demo
    mapUrl: "https://maps.google.com/?q=Spa+Miu+Asiatique+ALG",
  },
  oran: {
    id: "oran",
    city: "Oran",
    name: "Spa Miu Asiatique — Bir El Djir",
    address: "PC5W+FWV, 4e Rocade d’Oran, Bir El Djir",
    hours: "Daily: 09:00 – 23:00",
    phone: "+213 550 00 00 02", // Placeholder for demo
    mapUrl: "https://maps.google.com/?q=Spa+Miu+Asiatique+Oran",
  },
};

export const Rituals: Ritual[] = [
  {
    id: "asian-signature-massage",
    title: "Asian Signature Massage",
    category: "massage",
    shortDescription:
      "Deep tension relief inspired by traditional Chinese techniques.",
    durationMinutes: 60,
    priceDzd: 6500,
    depositDzd: 1500,
    featured: true,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "hammam-jacuzzi-circuit",
    title: "Hammam & Jacuzzi Circuit",
    category: "hammam",
    shortDescription:
      "Full thermal detox, gentle exfoliation, and warm hydrotherapy.",
    durationMinutes: 90,
    priceDzd: 8000,
    depositDzd: 2000,
    featured: true,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "revitalizing-facial",
    title: "Revitalizing Facial",
    category: "skincare",
    shortDescription: "Hydrating botanical ritual for luminous, balanced skin.",
    durationMinutes: 45,
    priceDzd: 5000,
    depositDzd: 1000,
    featured: true,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "mind-body-yoga",
    title: "Mind-Body Yoga",
    category: "wellness",
    shortDescription: "Guided breathing and gentle mobility in a calm studio.",
    durationMinutes: 60,
    priceDzd: 3500,
    depositDzd: 1000,
    featured: false,
    availableBranches: ["algiers"],
  },
];
