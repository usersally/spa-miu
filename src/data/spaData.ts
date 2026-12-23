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
  {
    id: "hydra-facial",
    title: "Nettoyage de peau Hydra Facial",
    category: "skincare",
    shortDescription:
      "Deep cleansing and hydration ritual inspired by Chinese meridian care.",
    description:
      "Deep cleansing, exfoliation, and hydration facial following the Chinese meridian approach for luminous, balanced skin.",
    durationMinutes: 50,
    priceDzd: 12000,
    depositDzd: 3000,
    featured: false,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "bojin-sculpt-facial",
    title: "Nettoyage peau + Massage facial sculptant Bojin",
    category: "skincare",
    shortDescription:
      "Skin cleansing paired with sculpting Bojin meridian facial massage.",
    description:
      "Combines thorough pore cleansing with Bojin meridian sculpting to relieve facial tension and define contours.",
    durationMinutes: 70,
    priceDzd: 16000,
    depositDzd: 4000,
    featured: false,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "lifting-facial",
    title: "Nettoyage peau + Massage facial liftant",
    category: "skincare",
    shortDescription:
      "Purifying facial with a lifting massage for firmer-looking skin.",
    description:
      "Purifying skin prep followed by a targeted lifting massage designed to restore elasticity and glow.",
    durationMinutes: 70,
    priceDzd: 18000,
    depositDzd: 4500,
    featured: false,
    availableBranches: ["algiers", "oran"],
  },
  {
    id: "bojin-lifting-facial",
    title: "Nettoyage peau + Massage facial sculptant Bojin + liftant",
    category: "skincare",
    shortDescription: "Complete Bojin sculpting and lifting facial protocol.",
    description:
      "Our complete facial ritual combining deep cleansing, Bojin sculpting, and lifting techniques for maximum radiance.",
    durationMinutes: 90,
    priceDzd: 22000,
    depositDzd: 5000,
    featured: false,
    availableBranches: ["algiers", "oran"],
  },
];

export type PillarSlug = "hammam" | "massage" | "headspa" | "piscine" | "yoga";

export interface RitualOption {
  id: string;
  labelFr: string;
  labelEn: string;
  durationLabel?: string;
  priceDzd: number;
  noteFr?: string;
  noteEn?: string;
  includesFr?: string[];
  includesEn?: string[];
}

export interface ServicePillar {
  id: PillarSlug;
  titleFr: string;
  titleEn: string;
  shortDescFr: string;
  shortDescEn: string;
  descriptionFr: string;
  descriptionEn: string;
  startingPriceDzd: number;
  defaultDurationMinutes: number;
  availableBranches: Array<"algiers" | "oran">;
  options: RitualOption[];
  scheduleFr?: string[];
  scheduleEn?: string[];
  policyNoteFr?: string;
  policyNoteEn?: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "hammam",
    titleFr: "Hammam",
    titleEn: "Hammam",
    shortDescFr: "Parcours vapeur, kessa, savon noir et packs complets.",
    shortDescEn: "Steam circuit, kessa scrub, black soap, and signature packs.",
    descriptionFr:
      "Rituel thermal complet avec accès au parcours spa, bain de vapeur, exfoliation à la kessa, modelage au savon noir et pause détente.",
    descriptionEn:
      "Complete thermal ritual with spa circuit access, steam bath, kessa exfoliation, black soap massage, and relaxation break.",
    startingPriceDzd: 12000,
    defaultDurationMinutes: 90,
    availableBranches: ["algiers", "oran"],
    options: [
      {
        id: "pack-jinn",
        labelFr: "Pack Jinn",
        labelEn: "Pack Jinn",
        durationLabel: "90 min",
        priceDzd: 12000,
        includesFr: [
          "Accès au parcours spa",
          "Bain à la vapeur hammam",
          "Exfoliation à la kessa",
          "Modelage au savon noir",
          "Savonnage cheveux et corps",
          "Massage antistress 30 min (en cabine)",
          "Pause détente",
        ],
        includesEn: [
          "Spa circuit access",
          "Hammam steam bath",
          "Kessa exfoliation",
          "Black soap massage",
          "Hair & body wash",
          "30-min anti-stress massage (in cabin)",
          "Rest break",
        ],
      },
      {
        id: "pack-ylang",
        labelFr: "Pack Ylang",
        labelEn: "Pack Ylang",
        durationLabel: "120 min",
        priceDzd: 14000,
        includesFr: [
          "Accès au parcours spa (piscine)",
          "Bain à la vapeur hammam",
          "Exfoliation à la kessa",
          "Modelage au savon noir",
          "Savonnage cheveux et corps",
          "Soins corporel gommages",
          "Massage antistress 30 min (en cabine)",
          "Pause détente",
        ],
        includesEn: [
          "Spa circuit access (pool)",
          "Hammam steam bath",
          "Kessa exfoliation",
          "Black soap massage",
          "Hair & body wash",
          "Body scrub treatments",
          "30-min anti-stress massage (in cabin)",
          "Rest break",
        ],
      },
      {
        id: "pack-miu",
        labelFr: "Pack Miu",
        labelEn: "Pack Miu",
        durationLabel: "150 min",
        priceDzd: 17000,
        includesFr: [
          "Accès au parcours spa (piscine)",
          "Bain à la vapeur hammam",
          "Exfoliation à la kessa",
          "Modelage au savon noir",
          "Savonnage cheveux et corps",
          "Soins corporel gommages",
          "Massage antistress 60 min (en cabine)",
          "Pause détente",
        ],
        includesEn: [
          "Spa circuit access (pool)",
          "Hammam steam bath",
          "Kessa exfoliation",
          "Black soap massage",
          "Hair & body wash",
          "Body scrub treatments",
          "60-min anti-stress massage (in cabin)",
          "Rest break",
        ],
      },
    ],
  },
  {
    id: "massage",
    titleFr: "Massage",
    titleEn: "Massage",
    shortDescFr: "Huiles aromatiques, pierres chaudes, baume et herbes.",
    shortDescEn:
      "Aromatic oils, hot stones, balm treatments, and herbal compress.",
    descriptionFr:
      "Séances en cabine sur mesure : huiles aromatiques, huiles chaudes, traitement au baume, boule de compresse aux herbes et pierres chaudes.",
    descriptionEn:
      "Tailored cabin bodywork: aromatic oils, warm oils, balm treatment, herbal compress ball, and hot stones.",
    startingPriceDzd: 7000,
    defaultDurationMinutes: 60,
    availableBranches: ["algiers", "oran"],
    policyNoteFr: "4 séances achetées : -1000 DA (valable 1 mois).",
    policyNoteEn: "Buy 4 sessions: -1,000 DA (valid for 1 month).",
    options: [
      {
        id: "oil-30",
        labelFr: "Massage aux huiles aromatiques",
        labelEn: "Aromatic Oil Massage",
        durationLabel: "30 min",
        priceDzd: 7000,
      },
      {
        id: "oil-60",
        labelFr: "Massage aux huiles aromatiques",
        labelEn: "Aromatic Oil Massage",
        durationLabel: "60 min",
        priceDzd: 10000,
      },
      {
        id: "warm-oil-60",
        labelFr: "Massage aux huiles chaudes",
        labelEn: "Warm Oil Massage",
        durationLabel: "60 min",
        priceDzd: 12000,
      },
      {
        id: "balm-60",
        labelFr: "Huiles aromatiques + traitement au baume",
        labelEn: "Aromatic Oil + Balm Treatment",
        durationLabel: "60 min",
        priceDzd: 12000,
      },
      {
        id: "balm-90",
        labelFr: "Huiles aromatiques + traitement au baume",
        labelEn: "Aromatic Oil + Balm Treatment",
        durationLabel: "90 min",
        priceDzd: 15000,
      },
      {
        id: "stones-90",
        labelFr: "Massage aux huiles avec pierres chaudes",
        labelEn: "Hot Stone Oil Massage",
        durationLabel: "90 min",
        priceDzd: 16000,
      },
      {
        id: "herbs-90",
        labelFr: "Massage aux huiles avec boule de compresse aux herbes",
        labelEn: "Herbal Compress Oil Massage",
        durationLabel: "90 min",
        priceDzd: 18000,
      },
    ],
  },
  {
    id: "headspa",
    titleFr: "Headspa",
    titleEn: "Headspa",
    shortDescFr: "Massage oriental de la tête asiatique, seul ou avec corps.",
    shortDescEn: "Asian oriental head massage, solo or paired with body work.",
    descriptionFr:
      "Protocole apaisant du cuir chevelu et des méridiens inspiré des rituels asiatiques, disponible en format ciblé ou combiné avec massage du corps.",
    descriptionEn:
      "Soothing scalp and meridian ritual inspired by Asian techniques, available as a focused head session or combined with body massage.",
    startingPriceDzd: 10000,
    defaultDurationMinutes: 60,
    availableBranches: ["algiers", "oran"],
    policyNoteFr: "4 séances achetées : -1000 DA (valable 1 mois).",
    policyNoteEn: "Buy 4 sessions: -1,000 DA (valid for 1 month).",
    options: [
      {
        id: "headspa-60",
        labelFr: "Massage oriental de la tête asiatique (HEAD SPA)",
        labelEn: "Asian Oriental Head Massage (HEAD SPA)",
        durationLabel: "60 min",
        priceDzd: 10000,
      },
      {
        id: "headspa-body-90",
        labelFr: "Head Spa + massage du corps",
        labelEn: "Head Spa + Body Massage",
        durationLabel: "90 min",
        priceDzd: 15000,
      },
    ],
  },
  {
    id: "piscine",
    titleFr: "Piscine",
    titleEn: "Pool",
    shortDescFr: "Accès parcours spa & piscine inclus dans les packs et yoga.",
    shortDescEn:
      "Spa circuit & pool access included in signature packs and yoga.",
    descriptionFr:
      "Profitez de l’espace piscine dans le cadre du parcours spa (Pack Ylang, Pack Miu) ou après votre séance libre de yoga.",
    descriptionEn:
      "Enjoy the pool area as part of the spa circuit (Pack Ylang, Pack Miu) or after your drop-in yoga class.",
    startingPriceDzd: 2500,
    defaultDurationMinutes: 60,
    availableBranches: ["algiers", "oran"],
    options: [
      {
        id: "pool-via-yoga",
        labelFr: "Séance libre yoga + accès piscine après session",
        labelEn: "Drop-in Yoga + Post-Session Pool Access",
        priceDzd: 2500,
      },
      {
        id: "pool-ylang",
        labelFr: "Inclus dans Pack Ylang (parcours spa + hammam + 30m)",
        labelEn: "Included in Pack Ylang (spa circuit + hammam + 30m)",
        durationLabel: "120 min",
        priceDzd: 14000,
      },
      {
        id: "pool-miu",
        labelFr: "Inclus dans Pack Miu (parcours spa + hammam + 60m)",
        labelEn: "Included in Pack Miu (spa circuit + hammam + 60m)",
        durationLabel: "150 min",
        priceDzd: 17000,
      },
    ],
  },
  {
    id: "yoga",
    titleFr: "Yoga",
    titleEn: "Yoga",
    shortDescFr: "Abonnement mensuel, séance libre avec piscine & horaires.",
    shortDescEn: "Monthly pass, drop-in class with pool access & weekly hours.",
    descriptionFr:
      "Cours guidés avec @OUASSILA. Choisissez l’abonnement mensuel ou la séance libre incluant l’accès à la piscine après la session.",
    descriptionEn:
      "Guided classes with @OUASSILA. Choose the monthly membership or a drop-in session with post-class pool access.",
    startingPriceDzd: 2500,
    defaultDurationMinutes: 60,
    availableBranches: ["algiers", "oran"],
    options: [
      {
        id: "yoga-monthly",
        labelFr: "Abonnement mensuel (4 séances)",
        labelEn: "Monthly Membership (4 sessions)",
        priceDzd: 9000,
      },
      {
        id: "yoga-dropin",
        labelFr:
          "Séance libre (incluant l’accès à la piscine après la session)",
        labelEn: "Drop-in Session (includes pool access after class)",
        priceDzd: 2500,
      },
    ],
    scheduleFr: [
      "Dimanche et Jeudi à 10h",
      "Samedi, Lundi et Mercredi à 18h",
      "Vendredi à 16h",
      "PS : Samedi et Mercredi MIXTES avec @OUASSILA",
    ],
    scheduleEn: [
      "Sunday & Thursday at 10:00 AM",
      "Saturday, Monday & Wednesday at 6:00 PM",
      "Friday at 4:00 PM",
      "Note: Saturday & Wednesday are MIXED with @OUASSILA",
    ],
  },
];
export interface BookingOption {
  id: string;
  pillarId: PillarSlug;
  labelFr: string;
  labelEn: string;
  durationLabel?: string;
  priceDzd: number;
  availableBranches: Array<"algiers" | "oran">;
}

export const BOOKING_OPTIONS: BookingOption[] = SERVICE_PILLARS.flatMap(
  (pillar) =>
    pillar.options.map((opt) => ({
      id: opt.id,
      pillarId: pillar.id,
      labelFr: `${pillar.titleFr} — ${opt.labelFr}`,
      labelEn: `${pillar.titleEn} — ${opt.labelEn}`,
      durationLabel: opt.durationLabel,
      priceDzd: opt.priceDzd,
      availableBranches: pillar.availableBranches,
    })),
);
