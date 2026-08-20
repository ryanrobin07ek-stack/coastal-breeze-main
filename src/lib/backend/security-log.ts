import { getSupabaseAdmin } from "./supabase";

type SecurityEvent = {
  eventType: string;
  actorEmail?: string | null;
  ipAddress?: string | null;
  detail?: Record<string, unknown>;
};

/**
 * Cheap audit trail. Never throws — a logging failure should never break
 * the actual request. Call this for: failed admin logins, booking status
 * changes, room edits, rate-limit trips, chatbot abuse.
 */
export async function logSecurityEvent(event: SecurityEvent) {
  try {
    const supabase = getSupabaseAdmin();
    await supabase.from("security_events").insert({
      event_type: event.eventType,
      actor_email: event.actorEmail ?? null,
      ip_address: event.ipAddress ?? null,
      detail: event.detail ?? {},
    });
  } catch (err) {
    console.error("Failed to log security event", event.eventType, err);
  }
}
