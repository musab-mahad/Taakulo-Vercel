import sadaqo from "../assets/sadaqo.png";
import emergency from "../assets/emergency.webp";

// ✅ Handles Next image imports correctly
const imgSrc = (v: any) => (typeof v === "string" ? v : v?.src);

export const SEED_FUNDRAISERS = [
  {
    id: "6029",
    title: "Community Hygiene Kits",
    location: "Mogadishu, Somalia",
    category: "Health",
    story:
      "Hygiene kits help prevent disease outbreaks.\n\nSupport soap, sanitizer, and basic hygiene materials.",

    coverDataUrl: imgSrc(emergency),
    media: [imgSrc(emergency)],

    goalUsd: 5000,
    raisedUsd: 2750,
    donationsCount: 34,

    createdAt: Date.now() - 12 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,

    status: "ACTIVE",

    createdBy: "seed@taakulo.so",
    createdByName: "Taakulo",

    donations: [
      { name: "Anonymous", amount: 200, note: "Today" },
      { name: "Sagal", amount: 80, note: "2d ago" },
      { name: "Ismail", amount: 50, note: "5d ago" },
    ],
  },

  {
    id: "6001",
    title: "Support for Children Without Parents",
    location: "Mogadishu, Somalia",
    category: "Family",
    story:
      "This is a sample fundraiser available to everyone.\n\nYou can browse it and use it as a reference.",

    coverDataUrl: imgSrc(sadaqo),
    media: [imgSrc(sadaqo)],

    goalUsd: 20000,
    raisedUsd: 12320,
    donationsCount: 53,

    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,

    status: "ACTIVE",

    createdBy: "seed@taakulo.so",
    createdByName: "Taakulo",

    donations: [
      { name: "Musab Haji", amount: 5500, note: "Recent donation" },
      { name: "Anonymous", amount: 3150, note: "2hr ago" },
      { name: "Ibrahim Omer", amount: 2000, note: "10d ago" },
    ],
  },
];
