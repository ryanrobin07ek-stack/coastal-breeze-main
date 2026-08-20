import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

const titles: Record<string, string> = {
  "/rooms": "STAY",
  "/book": "RESERVE",
  "/offers": "OFFERS",
  "/gallery": "GALLERY",
  "/location": "BAMBURI",
  "/experience": "THE COAST",
  "/about": "DON LONUR",
  "/contact": "SAY HELLO",
};

/**
 * Route transition veil: a colour + typography sweep over the page. Purely
 * decorative; it never scrolls or blocks navigation.
 */
export function RouteVeil() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = usePrefersReducedMotion();
  const [veil, setVeil] = useState<string | null>(null);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (first) {
      setFirst(false);
      return;
    }
    if (reduced) return;
    const key = Object.keys(titles).find((k) => pathname.startsWith(k));
    setVeil((key && titles[key]) || "DON LONUR");

    const t = window.setTimeout(() => setVeil(null), 620);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, reduced]);

  return (
    <AnimatePresence>
      {veil && (
        <motion.div
          key={pathname}
          initial={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
          animate={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
          exit={{ clipPath: "inset(0 0 100% 0)", opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 0.9, 0.2, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-deep"
        >
          <motion.span
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-3xl tracking-[0.2em] text-[oklch(0.93_0.035_80)] sm:text-5xl"
          >
            {veil}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
