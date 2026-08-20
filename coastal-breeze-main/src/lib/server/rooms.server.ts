import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "./supabase";

export type DbRoom = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  price_per_night: number;
  currency: string;
  capacity: number;
  beds: string | null;
  size_sqm: number | null;
  bathroom: string | null;
  outdoor: string | null;
  beach_proximity: string | null;
  breakfast: string | null;
  amenities: string[];
  description: string[];
  images: { src: string; alt: string; width: number; height: number }[];
};

const availabilityQuerySchema = z.object({
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.number().min(1).max(20),
  roomSlug: z.string().optional(),
});

export type RoomAvailability = {
  room: DbRoom;
  status: "available" | "limited" | "unavailable";
  nightlyRate: number;
  nights: number;
  total: number;
  note: string;
};

function nightsBetween(checkIn: string, checkOut: string) {
  const a = new Date(`${checkIn}T00:00:00`).getTime();
  const b = new Date(`${checkOut}T00:00:00`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

/**
 * Real availability check — replaces the deterministic-random mock in
 * src/lib/availability.ts. A room is unavailable for a date range if any
 * *non-cancelled* booking overlaps that range.
 */
export const getAvailability = createServerFn({ method: "GET" })
  .validator(availabilityQuerySchema)
  .handler(async ({ data }): Promise<RoomAvailability[]> => {
    const { checkIn, checkOut, guests, roomSlug } = data;
    const nights = nightsBetween(checkIn, checkOut) || 1;
    const supabase = getSupabaseAdmin();

    let roomQuery = supabase.from("rooms").select("*").eq("is_active", true);
    if (roomSlug) roomQuery = roomQuery.eq("slug", roomSlug);
    const { data: rooms, error: roomsError } = await roomQuery;
    if (roomsError) throw new Error(`Failed to load rooms: ${roomsError.message}`);
    if (!rooms || rooms.length === 0) return [];

    const roomIds = rooms.map((r) => r.id);

    // Overlap rule: existing.check_in < new.check_out AND existing.check_out > new.check_in
    const { data: overlapping, error: bookingsError } = await supabase
      .from("bookings")
      .select("room_id")
      .in("room_id", roomIds)
      .neq("status", "cancelled")
      .lt("check_in", checkOut)
      .gt("check_out", checkIn);
    if (bookingsError) throw new Error(`Failed to check availability: ${bookingsError.message}`);

    const bookedRoomIds = new Set((overlapping ?? []).map((b) => b.room_id));

    return (rooms as DbRoom[]).map((room) => {
      const fitsGuests = room.capacity >= guests;
      const isBooked = bookedRoomIds.has((room as unknown as { id: string }).id);
      const status: RoomAvailability["status"] = !fitsGuests || isBooked ? "unavailable" : "available";

      return {
        room,
        status,
        nightlyRate: room.price_per_night,
        nights,
        total: room.price_per_night * nights,
        note: !fitsGuests
          ? `Sleeps up to ${room.capacity} guests`
          : isBooked
            ? "Not available for these dates"
            : "Available",
      };
    });
  });

export const listActiveRooms = createServerFn({ method: "GET" }).handler(async (): Promise<DbRoom[]> => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("rooms").select("*").eq("is_active", true).order("price_per_night");
  if (error) throw new Error(`Failed to load rooms: ${error.message}`);
  return (data ?? []) as DbRoom[];
});
