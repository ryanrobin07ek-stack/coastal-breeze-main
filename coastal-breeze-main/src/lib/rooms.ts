import room1a from "@/assets/room-1a.jpg";
import room1b from "@/assets/room-1b.jpg";
import room2a from "@/assets/room-2a.jpg";
import room2b from "@/assets/room-2b.jpg";
import room3a from "@/assets/room-3a.jpg";
import room3b from "@/assets/room-3b.jpg";
import room4a from "@/assets/room-4a.jpg";
import room4b from "@/assets/room-4b.jpg";

/**
 * DEMO CONTENT. Room copy, rates and availability below are placeholders for
 * layout only — they are not Don Lonur's published rates. Replace this module
 * with a real data source (see src/lib/availability.ts for the seam).
 */

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  /** Placeholder nightly rate in KES, demo only. */
  pricePerNight: number;
  currency: string;
  capacity: number;
  beds: string;
  sizeSqm: number;
  bathroom: string;
  outdoor: string;
  beachProximity: string;
  breakfast: string;
  amenities: string[];
  images: { src: string; alt: string; width: number; height: number }[];
  description: string[];
};

export const rooms: Room[] = [
  {
    slug: "coral-suite",
    name: "Coral Suite",
    tagline: "Carved wood, white linen, long slow mornings",
    pricePerNight: 11500,
    currency: "KES",
    capacity: 2,
    beds: "1 king bed",
    sizeSqm: 34,
    bathroom: "En-suite with rain shower",
    outdoor: "Private balcony with garden outlook",
    beachProximity: "A short walk to the shoreline",
    breakfast: "Breakfast available (placeholder)",
    amenities: [
      "Air conditioning",
      "Ceiling fan",
      "Wi-Fi",
      "Smart TV",
      "Mosquito screens",
      "Safe",
      "Daily housekeeping",
    ],
    images: [
      { src: room1a, alt: "Bedroom with white linen and a carved wooden headboard", width: 1400, height: 1000 },
      { src: room1b, alt: "Balcony with rattan chairs looking towards palms and the sea", width: 1400, height: 1000 },
    ],
    description: [
      "The Coral Suite catches the first light of the day. Louvred doors open onto a balcony where the palms move before you do.",
      "Cool plaster walls, a carved headboard and linen that smells of sun — this is the room for guests who want the coast to arrive slowly.",
    ],
  },
  {
    slug: "baharini-suite",
    name: "Baharini Suite",
    tagline: "High ceilings, canopy bed, garden-side calm",
    pricePerNight: 14800,
    currency: "KES",
    capacity: 3,
    beds: "1 king bed + 1 day bed",
    sizeSqm: 46,
    bathroom: "En-suite with twin basins and bathtub",
    outdoor: "Shaded veranda",
    beachProximity: "A short walk to the shoreline",
    breakfast: "Breakfast available (placeholder)",
    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Bathtub",
      "Sitting area",
      "Mini fridge",
      "Work desk",
    ],
    images: [
      { src: room2a, alt: "Spacious suite with canopy bed and high pitched ceiling", width: 1400, height: 1000 },
      { src: room2b, alt: "Bright bathroom with freestanding tub and garden window", width: 1400, height: 1000 },
    ],
    description: [
      "Baharini is the largest of the coastal rooms — a tall, quiet volume with a canopy bed and a veranda that stays cool all afternoon.",
      "The bathroom faces greenery, so the light stays soft even at midday.",
    ],
  },
  {
    slug: "family-garden-room",
    name: "Family Garden Room",
    tagline: "Shutters, blue linen, doors onto the garden",
    pricePerNight: 16200,
    currency: "KES",
    capacity: 4,
    beds: "3 single beds + 1 sofa bed",
    sizeSqm: 42,
    bathroom: "En-suite with walk-in shower",
    outdoor: "Direct access to the courtyard garden",
    beachProximity: "A short walk to the shoreline",
    breakfast: "Breakfast available (placeholder)",
    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Family-friendly layout",
      "Extra bedding on request",
      "Garden access",
    ],
    images: [
      { src: room3a, alt: "Bright family room with wooden shutters and blue bed linen", width: 1400, height: 1000 },
      { src: room3b, alt: "Open doors onto a courtyard garden with bougainvillea", width: 1400, height: 1000 },
    ],
    description: [
      "Built for travelling families: shutters that block the heat, room to spread out, and doors that open straight onto the bougainvillea.",
      "Children can be children here without anyone reminding them where they are.",
    ],
  },
  {
    slug: "rooftop-studio",
    name: "Rooftop Studio",
    tagline: "Ocean horizon, high light, a terrace of your own",
    pricePerNight: 18900,
    currency: "KES",
    capacity: 2,
    beds: "1 queen bed",
    sizeSqm: 38,
    bathroom: "En-suite with walk-in shower",
    outdoor: "Private rooftop terrace with daybed",
    beachProximity: "A short walk to the shoreline",
    breakfast: "Breakfast available (placeholder)",
    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Kitchenette",
      "Private terrace",
      "Sea outlook",
    ],
    images: [
      { src: room4a, alt: "Studio room with tall windows facing the ocean", width: 1400, height: 1200 },
      { src: room4b, alt: "Private rooftop terrace with daybed and parasol above the sea", width: 1400, height: 1200 },
    ],
    description: [
      "The top of the house. Windows on two sides, the horizon in front of you, and a terrace where the evening breeze does all the work.",
      "Best for couples and long stays.",
    ],
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export function formatPrice(amount: number, currency = "KES") {
  return `${currency} ${amount.toLocaleString("en-KE")}`;
}
