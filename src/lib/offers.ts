/**
 * DEMO OFFERS. Placeholder structure so real date-based pricing can be plugged
 * in later. `discountPct` and `windows` are illustrative, not published deals.
 */

export type Offer = {
  slug: string;
  name: string;
  blurb: string;
  conditions: string;
  discountPct: number;
  /** Demo date windows the offer applies to (inclusive). */
  windows: { from: string; to: string }[];
  accent: "ocean" | "coral" | "palm" | "sunset" | "turquoise";
};

const year = new Date().getFullYear();

export const offers: Offer[] = [
  {
    slug: "weekday-escape",
    name: "Weekday Escape",
    blurb: "Arrive Sunday to Thursday and let the coast stay quiet.",
    conditions: "Minimum 2 nights · demo terms",
    discountPct: 12,
    windows: [{ from: `${year}-01-08`, to: `${year}-12-15` }],
    accent: "ocean",
  },
  {
    slug: "long-stay",
    name: "Long Stay",
    blurb: "Seven nights or more, for people who unpack properly.",
    conditions: "7+ nights · demo terms",
    discountPct: 18,
    windows: [{ from: `${year}-01-01`, to: `${year}-12-31` }],
    accent: "palm",
  },
  {
    slug: "early-booking",
    name: "Early Booking",
    blurb: "Reserve well ahead of your arrival.",
    conditions: "Booked 60+ days ahead · demo terms",
    discountPct: 10,
    windows: [{ from: `${year}-02-01`, to: `${year}-11-30` }],
    accent: "turquoise",
  },
  {
    slug: "couples-getaway",
    name: "Couples Getaway",
    blurb: "Two guests, a terrace, and the sound of water.",
    conditions: "2 guests · selected rooms · demo terms",
    discountPct: 15,
    windows: [{ from: `${year}-03-01`, to: `${year}-06-30` }],
    accent: "coral",
  },
  {
    slug: "family-stay",
    name: "Family Stay",
    blurb: "More beds, more shade, fewer negotiations.",
    conditions: "3+ guests · demo terms",
    discountPct: 14,
    windows: [{ from: `${year}-04-01`, to: `${year}-09-30` }],
    accent: "sunset",
  },
];

function within(date: string, offer: Offer) {
  return offer.windows.some((w) => date >= w.from && date <= w.to);
}

/** Demo quote: normal rate vs offer rate for a chosen arrival date. */
export function quoteOffer(offer: Offer, checkIn: string, baseNightly = 14800) {
  const applies = checkIn ? within(checkIn, offer) : false;
  const offerRate = applies
    ? Math.round((baseNightly * (1 - offer.discountPct / 100)) / 100) * 100
    : baseNightly;
  return {
    applies,
    normalRate: baseNightly,
    offerRate,
    saving: baseNightly - offerRate,
  };
}
