import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "./supabase";
import { requireAdmin } from "./auth";
import { logSecurityEvent } from "./security-log";

// Strip anything that isn't plain text — no HTML/script content stored, ever.
function sanitizeText(input: string, maxLen: number) {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

const createBookingSchema = z.object({
  roomSlug: z.string().min(1).max(100),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().min(1).max(20),
  guestName: z.string().min(1).max(200),
  guestEmail: z.string().email().max(320),
  guestPhone: z.string().max(40).optional(),
  notes: z.string().max(1000).optional(),
});

function nightsBetween(checkIn: string, checkOut: string) {
  const a = new Date(`${checkIn}T00:00:00`).getTime();
  const b = new Date(`${checkOut}T00:00:00`).getTime();
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

/**
 * Creates a booking. Price is ALWAYS recalculated here from the room's
 * current price_per_night — client-submitted totals are never trusted.
 * Runs the same overlap check as getAvailability as a final guard against
 * a race (two people booking the same room in the same instant).
 */
export const createBooking = createServerFn({ method: "POST" })
  .validator(createBookingSchema)
  .handler(async ({ data }) => {
    const nights = nightsBetween(data.checkIn, data.checkOut);
    if (nights < 1) {
      throw new Error("Check-out must be after check-in.");
    }

    const supabase = getSupabaseAdmin();

    const { data: room, error: roomError } = await supabase
      .from("rooms")
      .select("*")
      .eq("slug", data.roomSlug)
      .eq("is_active", true)
      .single();
    if (roomError || !room) {
      throw new Error("That room isn't available.");
    }
    if (room.capacity < data.guests) {
      throw new Error(`This room sleeps up to ${room.capacity} guests.`);
    }

    // Re-check overlap right before insert to close the race window.
    const { data: overlapping, error: overlapError } = await supabase
      .from("bookings")
      .select("id")
      .eq("room_id", room.id)
      .neq("status", "cancelled")
      .lt("check_in", data.checkOut)
      .gt("check_out", data.checkIn)
      .limit(1);
    if (overlapError) throw new Error("Could not verify availability, try again.");
    if (overlapping && overlapping.length > 0) {
      throw new Error("This room was just booked for those dates. Try different dates.");
    }

    const nightlyRate = room.price_per_night as number;
    const totalPrice = nightlyRate * nights;

    const { data: booking, error: insertError } = await supabase
      .from("bookings")
      .insert({
        room_id: room.id,
        guest_name: sanitizeText(data.guestName, 200),
        guest_email: data.guestEmail.trim().toLowerCase().slice(0, 320),
        guest_phone: data.guestPhone ? sanitizeText(data.guestPhone, 40) : null,
        check_in: data.checkIn,
        check_out: data.checkOut,
        nights,
        nightly_rate: nightlyRate,
        total_price: totalPrice,
        status: "pending",
        notes: data.notes ? sanitizeText(data.notes, 1000) : null,
      })
      .select("id, check_in, check_out, nights, total_price, status")
      .single();
    if (insertError) throw new Error("Could not create booking, try again.");

    await logSecurityEvent({
      eventType: "booking_created",
      detail: { bookingId: booking.id, roomSlug: data.roomSlug },
    });

    return booking;
  });

// ============================================================
// ADMIN-ONLY booking management — every handler starts with requireAdmin()
// ============================================================

const listBookingsSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled", "all"]).default("all"),
});

export const adminListBookings = createServerFn({ method: "GET" })
  .validator(listBookingsSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const supabase = getSupabaseAdmin();
    let query = supabase
      .from("bookings")
      .select("*, rooms(name, slug)")
      .order("check_in", { ascending: true });
    if (data.status !== "all") query = query.eq("status", data.status);
    const { data: bookings, error } = await query;
    if (error) throw new Error(`Failed to load bookings: ${error.message}`);
    return bookings ?? [];
  });

const updateBookingStatusSchema = z.object({
  bookingId: z.string().uuid(),
  status: z.enum(["confirmed", "cancelled"]),
});

export const adminUpdateBookingStatus = createServerFn({ method: "POST" })
  .validator(updateBookingStatusSchema)
  .handler(async ({ data }) => {
    const admin = await requireAdmin();
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("bookings")
      .update({ status: data.status, updated_at: new Date().toISOString() })
      .eq("id", data.bookingId);
    if (error) throw new Error(`Failed to update booking: ${error.message}`);

    await logSecurityEvent({
      eventType: `booking_${data.status}`,
      actorEmail: admin.email,
      detail: { bookingId: data.bookingId },
    });

    return { ok: true };
  });
