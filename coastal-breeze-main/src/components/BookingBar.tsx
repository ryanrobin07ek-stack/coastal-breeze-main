import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { rooms } from "@/lib/rooms";
import { todayISO } from "@/lib/availability";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "hero" | "panel";
  className?: string;
  initial?: { checkIn?: string; checkOut?: string; guests?: number; room?: string };
};

/**
 * Primary booking entry point. Submits to /book — no scrolling, no popups.
 */
export function BookingBar({ variant = "hero", className, initial }: Props) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState(initial?.checkIn ?? todayISO(1));
  const [checkOut, setCheckOut] = useState(initial?.checkOut ?? todayISO(3));
  const [guests, setGuests] = useState(initial?.guests ?? 2);
  const [room, setRoom] = useState(initial?.room ?? "any");

  const field =
    "w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground";
  const cell =
    "flex flex-col gap-1 border-border px-4 py-3 sm:px-5 sm:py-4 border-b sm:border-b-0 sm:border-r last:border-none";

  return (
    <form
      className={cn(
        "grid overflow-hidden rounded-sm border border-border bg-card/95 shadow-[var(--shadow-lift)] backdrop-blur-md",
        "sm:grid-cols-[1fr_1fr_0.7fr_1fr_auto]",
        variant === "hero" && "sm:items-stretch",
        className,
      )}
      onSubmit={(e) => {
        e.preventDefault();
        navigate({
          to: "/book",
          search: { checkIn, checkOut, guests, room: room === "any" ? undefined : room },
        });
      }}
    >
      <label className={cell}>
        <span className="eyebrow">Check-in</span>
        <input
          type="date"
          className={field}
          value={checkIn}
          min={todayISO()}
          onChange={(e) => setCheckIn(e.target.value)}
          required
        />
      </label>

      <label className={cell}>
        <span className="eyebrow">Check-out</span>
        <input
          type="date"
          className={field}
          value={checkOut}
          min={checkIn}
          onChange={(e) => setCheckOut(e.target.value)}
          required
        />
      </label>

      <label className={cell}>
        <span className="eyebrow">Guests</span>
        <select
          className={field}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>

      <label className={cell}>
        <span className="eyebrow">Room</span>
        <select className={field} value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="any">Any room</option>
          {rooms.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="bg-accent px-6 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground transition-colors hover:bg-[var(--sunset)] sm:px-8"
      >
        CHECK AVAILABILITY
      </button>
    </form>
  );
}
