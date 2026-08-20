import { Link } from "@tanstack/react-router";
import { Botanical } from "./Botanical";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-deep text-[oklch(0.97_0.012_88)]">
      <Botanical variant="frond" className="right-[-8%] top-[-10%] h-48 w-80 opacity-25" />
      <div className="mx-auto max-w-[100rem] px-4 py-16 sm:px-8">
        <h2 className="max-w-3xl font-display text-3xl leading-[1.1] sm:text-5xl">
          A coastal stay worth arriving for.
        </h2>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.65)]">Visit</p>
            <p className="mt-3 text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.8)]">
              Don Lonur
              <br />
              Bamburi, Mombasa
              <br />
              Kenya
            </p>
          </div>
          <div>
            <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.65)]">Contact</p>
            <p className="mt-3 text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.8)]">
              +254 700 000 000 <span className="opacity-60">(placeholder)</span>
              <br />
              stay@donlonur.example{" "}
              <span className="opacity-60">(placeholder)</span>
            </p>
          </div>
          <div>
            <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.65)]">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { to: "/rooms", label: "Rooms" },
                { to: "/experience", label: "Experience" },
                { to: "/offers", label: "Offers" },
                { to: "/gallery", label: "Gallery" },
                { to: "/location", label: "Location" },
                { to: "/about", label: "About" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[oklch(0.97_0.012_88_/_0.8)] transition-colors hover:text-[var(--turquoise)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.65)]">Reserve</p>
            <Link
              to="/book"
              className="mt-3 inline-flex rounded-full bg-[var(--coral)] px-6 py-3 text-[0.72rem] tracking-[0.2em] text-[oklch(0.99_0.01_88)]"
            >
              BOOK A ROOM
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[oklch(0.93_0.035_80_/_0.18)] pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-xs leading-relaxed text-[oklch(0.97_0.012_88_/_0.55)]">
            Rates, offers and availability shown on this site are demonstration data for
            layout purposes and are not published Don Lonur prices. Photography is
            illustrative coastal imagery unless stated otherwise.
          </p>
          <Link
            to="/admin/login"
            className="shrink-0 text-xs tracking-[0.15em] text-[oklch(0.97_0.012_88_/_0.4)] transition-colors hover:text-[oklch(0.97_0.012_88_/_0.8)]"
          >
            ADMIN
          </Link>
        </div>
      </div>
    </footer>
  );
}