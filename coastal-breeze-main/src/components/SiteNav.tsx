import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import menuImage from "@/assets/coast-1.jpg";
import { Botanical } from "./Botanical";

const links = [
  { to: "/rooms", label: "STAY" },
  { to: "/experience", label: "EXPERIENCE" },
  { to: "/offers", label: "OFFERS" },
  { to: "/gallery", label: "GALLERY" },
  { to: "/location", label: "LOCATION" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-[100rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-8">
          <Link
            to="/"
            className="min-w-0 font-display text-lg tracking-[0.22em] text-foreground sm:text-xl"
          >
            DON LONUR
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-[0.72rem] tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <Link
              to="/book"
              className="rounded-full bg-accent px-4 py-2 text-[0.7rem] tracking-[0.18em] text-accent-foreground transition-transform hover:-translate-y-0.5 sm:px-5"
            >
              BOOK A ROOM
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-foreground lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="hidden shrink-0 items-center gap-2 text-[0.7rem] tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground lg:flex"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="fullscreen-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 0.9, 0.2, 1] }}
            className="fixed inset-0 z-50 overflow-y-auto bg-sand"
            role="dialog"
            aria-label="Site menu"
          >
            <div className="relative min-h-dvh">
              <Botanical variant="frond" className="right-[-6%] top-[4%] h-40 w-72 opacity-60 sm:h-56 sm:w-[28rem]" />
              <Botanical variant="bougainvillea" flip className="bottom-0 left-[2%] h-56 w-36 opacity-70 sm:h-80 sm:w-52" />

              <div className="flex items-center justify-between px-4 py-3 sm:px-8">
                <span className="font-display text-lg tracking-[0.22em]">DON LONUR</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-foreground/20"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-10 px-4 pb-16 pt-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <nav aria-label="Menu" className="relative z-10">
                  <ul className="space-y-1">
                    {[...links, { to: "/about", label: "ABOUT" }, { to: "/contact", label: "CONTACT" }].map(
                      (l, i) => (
                        <motion.li
                          key={l.to}
                          initial={{ y: 26, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.12 + i * 0.05, duration: 0.5 }}
                        >
                          <Link
                            to={l.to}
                            className="block font-display text-[2.4rem] leading-[1.05] tracking-tight text-foreground transition-colors hover:text-accent sm:text-[3.6rem]"
                          >
                            {l.label}
                          </Link>
                        </motion.li>
                      ),
                    )}
                  </ul>
                  <Link
                    to="/book"
                    className="mt-10 inline-flex rounded-full bg-accent px-7 py-3 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
                  >
                    RESERVE A ROOM
                  </Link>
                </nav>

                <div className="relative z-10">
                  <div className="overflow-hidden rounded-sm">
                    <img
                      src={menuImage}
                      alt="Palm trees along a bright tropical shoreline"
                      className="h-64 w-full object-cover sm:h-[26rem]"
                      loading="lazy"
                      width={1800}
                      height={1200}
                    />
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Bamburi, Mombasa — Kenya's coast. Rooms a short walk from the sand,
                    with the Indian Ocean doing most of the talking.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
