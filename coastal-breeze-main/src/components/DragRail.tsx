import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * User-driven horizontal rail: native touch/trackpad scrolling plus pointer
 * dragging with light momentum. With `autoScroll`, the rail also drifts left to
 * right forever in a seamless chain (children must be duplicated by the caller);
 * the drift pauses while the visitor is dragging or hovering.
 */
export function DragRail({
  children,
  className,
  label,
  autoScroll = false,
  speed = 0.5,
}: {
  children: ReactNode;
  className?: string;
  label: string;
  autoScroll?: boolean;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ down: false, startX: 0, startLeft: 0, lastX: 0, v: 0, raf: 0 });
  const paused = useRef(false);
  const reduced = usePrefersReducedMotion();

  // Seamless chain: the caller renders the set twice, so wrapping at the
  // half-way point is invisible.
  const wrap = (el: HTMLElement) => {
    const half = el.scrollWidth / 2;
    if (half <= 0) return;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft < 0) el.scrollLeft += half;
  };

  useEffect(() => {
    if (!autoScroll || reduced) return;
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el && !paused.current && !state.current.down) {
        el.scrollLeft += speed;
        wrap(el);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoScroll, reduced, speed]);

  const momentum = () => {
    const el = ref.current;
    if (!el) return;
    const s = state.current;
    s.v *= 0.94;
    if (Math.abs(s.v) < 0.4) return;
    el.scrollLeft -= s.v;
    if (autoScroll) wrap(el);
    s.raf = requestAnimationFrame(momentum);
  };

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "drag-rail no-tap-highlight flex cursor-grab gap-4 active:cursor-grabbing sm:gap-6",
        className,
      )}
      onPointerEnter={() => {
        paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
      onKeyDown={(e) => {
        const el = ref.current;
        if (!el) return;
        if (e.key === "ArrowRight") {
          el.scrollLeft += 320;
          e.preventDefault();
        }
        if (e.key === "ArrowLeft") {
          el.scrollLeft -= 320;
          e.preventDefault();
        }
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") return;
        const el = ref.current;
        if (!el) return;
        cancelAnimationFrame(state.current.raf);
        state.current = {
          ...state.current,
          down: true,
          startX: e.clientX,
          lastX: e.clientX,
          startLeft: el.scrollLeft,
          v: 0,
        };
        el.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const s = state.current;
        const el = ref.current;
        if (!s.down || !el) return;
        el.scrollLeft = s.startLeft - (e.clientX - s.startX);
        if (autoScroll) wrap(el);
        s.v = e.clientX - s.lastX;
        s.lastX = e.clientX;
      }}
      onPointerUp={() => {
        if (!state.current.down) return;
        state.current.down = false;
        state.current.raf = requestAnimationFrame(momentum);
      }}
      onPointerCancel={() => {
        state.current.down = false;
      }}
    >
      {children}
    </div>
  );
}
