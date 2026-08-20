import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { adminListBookings, adminUpdateBookingStatus } from "@/lib/server/bookings.server";
import { UnauthorizedError } from "@/lib/server/auth";
import { formatPrice } from "@/lib/rooms";

export const Route = createFileRoute("/admin/")({
  loader: async () => {
    try {
      const bookings = await adminListBookings({ data: { status: "all" } });
      return { bookings };
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        throw redirect({ to: "/admin/login" });
      }
      throw err;
    }
  },
  component: AdminDashboard,
});

function AdminDashboard() {
  const { bookings } = Route.useLoaderData();
  const router = Route.useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function setStatus(bookingId: string, status: "confirmed" | "cancelled") {
    setPendingId(bookingId);
    try {
      await adminUpdateBookingStatus({ data: { bookingId, status } });
      router.invalidate();
    } finally {
      setPendingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-[78rem] px-4 py-16 sm:px-8">
      <p className="eyebrow">Admin</p>
      <h1 className="mt-4 font-display text-4xl text-foreground">Bookings</h1>

      <div className="mt-10 overflow-x-auto border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-card text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Dates</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b: any) => (
              <tr key={b.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <div>{b.guest_name}</div>
                  <div className="text-xs text-muted-foreground">{b.guest_email}</div>
                </td>
                <td className="px-4 py-3">{b.rooms?.name ?? b.room_id}</td>
                <td className="px-4 py-3">
                  {b.check_in} → {b.check_out} ({b.nights}n)
                </td>
                <td className="px-4 py-3">{formatPrice(b.total_price)}</td>
                <td className="px-4 py-3 capitalize">{b.status}</td>
                <td className="px-4 py-3">
                  {b.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        disabled={pendingId === b.id}
                        onClick={() => setStatus(b.id, "confirmed")}
                        className="rounded-full bg-accent px-3 py-1.5 text-xs text-accent-foreground disabled:opacity-50"
                      >
                        Confirm
                      </button>
                      <button
                        disabled={pendingId === b.id}
                        onClick={() => setStatus(b.id, "cancelled")}
                        className="rounded-full border border-border px-3 py-1.5 text-xs disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
