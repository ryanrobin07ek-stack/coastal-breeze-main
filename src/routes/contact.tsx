import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Botanical } from "@/components/Botanical";
import room1b from "@/assets/room-1b.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Don Lonur — Bamburi, Mombasa" },
      {
        name: "description",
        content:
          "Contact Don Lonur in Bamburi, Mombasa: phone, email, location and an enquiry form for stays and reservations.",
      },
      { property: "og:title", content: "Contact Don Lonur" },
      {
        property: "og:description",
        content: "Get in touch about a stay at Don Lonur in Bamburi, Mombasa.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <header className="relative overflow-hidden px-4 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="palm" flip className="left-[-2%] top-0 hidden h-72 w-48 opacity-55 lg:block" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            SAY HELLO
          </h1>
        </div>
      </header>

      <section className="mx-auto grid max-w-[78rem] gap-12 px-4 pb-24 sm:px-8 sm:pb-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <dl className="divide-y divide-border border-y border-border">
            {[
              ["Phone", "+254 700 000 000 (placeholder)"],
              ["Email", "stay@donlonur.example (placeholder)"],
              ["Location", "Bamburi, Mombasa, Kenya"],
              ["Hours", "Enquiries answered daily (placeholder)"],
            ].map(([k, v]) => (
              <div key={k} className="py-5">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 font-display text-xl">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 eyebrow">Social</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {["Instagram", "Facebook", "WhatsApp", "TripAdvisor"].map((s) => (
              <li
                key={s}
                className="rounded-full border border-border px-4 py-2 text-[0.7rem] tracking-[0.14em] text-muted-foreground"
              >
                {s.toUpperCase()} · TBC
              </li>
            ))}
          </ul>

          <img
            src={room1b}
            alt="Balcony with rattan chairs looking towards palms and the sea"
            loading="lazy"
            width={1400}
            height={1000}
            className="mt-10 h-56 w-full object-cover sm:h-72"
          />
        </div>

        <form
          className="border border-border bg-card p-6 sm:p-10"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message noted (demo)", {
              description: "This prototype form does not send email yet.",
            });
          }}
        >
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            Tell us when you'd like to arrive.
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="eyebrow">Name</span>
              <input
                required
                name="name"
                autoComplete="name"
                className="border-b border-border bg-transparent pb-2 text-sm outline-none focus-visible:border-accent"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="eyebrow">Email</span>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="border-b border-border bg-transparent pb-2 text-sm outline-none focus-visible:border-accent"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="eyebrow">Arrival</span>
              <input
                type="date"
                name="arrival"
                className="border-b border-border bg-transparent pb-2 text-sm outline-none focus-visible:border-accent"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="eyebrow">Guests</span>
              <select
                name="guests"
                className="border-b border-border bg-transparent pb-2 text-sm outline-none focus-visible:border-accent"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-6 flex flex-col gap-2">
            <span className="eyebrow">Message</span>
            <textarea
              name="message"
              rows={5}
              className="border-b border-border bg-transparent pb-2 text-sm outline-none focus-visible:border-accent"
            />
          </label>

          <button
            type="submit"
            className="mt-8 rounded-full bg-accent px-8 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
          >
            SEND ENQUIRY
          </button>

          <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
            {sent
              ? "Noted for the prototype — nothing has been sent yet."
              : "This form is a prototype; it does not deliver messages yet."}
          </p>
        </form>
      </section>
    </>
  );
}
