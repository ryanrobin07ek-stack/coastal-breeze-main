import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card that lifts on hover with a lagoon-blue glow tracking the pointer.
 * Purely presentational: the glow position is written to --px / --py, which
 * the `lift-card` utility reads.
 */
export function GlowCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn("lift-card", className)}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", `${((e.clientX - r.left) / r.width) * 100}%`);
        e.currentTarget.style.setProperty("--py", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
    >
      {children}
    </Tag>
  );
}
