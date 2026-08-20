import { rooms, type Room } from "./rooms";

/**
 * AVAILABILITY SEAM.
 *
 * Everything here is deterministic mock data so the frontend can be built and
 * reviewed. `searchAvailability` is the single function the UI calls — swap its
 * body for a server function / API call later and no component needs to change.
 */

export type AvailabilityQuery = {
  checkIn: string; // yyyy-mm-dd
  checkOut: string; // yyyy-mm-dd
  guests: number;
  roomSlug?: string;
};

export type RoomAvailability = {
  room: Room;
  status: "available" | "limited" | "unavailable";
  /** Demo nightly rate, not a published price. */
  nightlyRate: number;
  nights: number;
  total: number;
  note: string;
};

export function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(`${checkIn}T00:00:00`).getTime();
  const b = new Date(`${checkOut}T00:00:00`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

/** Stable pseudo-random from a string, so demo results don't flicker. */
function seed(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h % 1000) / 1000;
}

export function searchAvailability(query: AvailabilityQuery): RoomAvailability[] {
  const nights = nightsBetween(query.checkIn, query.checkOut) || 1;

  return rooms
    .filter((room) => (query.roomSlug ? room.slug === query.roomSlug : true))
    .map((room) => {
      const s = seed(`${room.slug}${query.checkIn}${query.checkOut}`);
      const fitsGuests = room.capacity >= query.guests;
      const status: RoomAvailability["status"] = !fitsGuests
        ? "unavailable"
        : s > 0.88
          ? "unavailable"
          : s > 0.66
            ? "limited"
            : "available";

      // demo seasonality: small deterministic swing around the placeholder rate
      const nightlyRate = Math.round((room.pricePerNight * (0.95 + s * 0.15)) / 100) * 100;

      return {
        room,
        status,
        nightlyRate,
        nights,
        total: nightlyRate * nights,
        note: !fitsGuests
          ? `Sleeps up to ${room.capacity} guests`
          : status === "limited"
            ? "Last room at these dates (demo data)"
            : status === "unavailable"
              ? "Not available for these dates (demo data)"
              : "Available (demo data)",
      };
    });
}
