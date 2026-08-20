import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { experiences } from "@/lib/experiences";
import { cn } from "@/lib/utils";

/** User-controlled experience selector. Nothing advances automatically. */
export function ExperienceSelector() {
  const [activeId, setActiveId] = useState(experiences[0]!.id);
  const active = experiences.find((e) => e.id === activeId)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <div>
        <ul className="divide-y divide-border border-y border-border">
          {experiences.map((exp) => {
            const isActive = exp.id === activeId;
            return (
              <li key={exp.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(exp.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="font-display text-2xl leading-none sm:text-[2rem]">
                    {exp.label}
                  </span>
                  <span
                    className={cn(
                      "h-px flex-1 origin-left transition-transform duration-500",
                      isActive ? "scale-x-100 bg-accent" : "scale-x-0 bg-border",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
          {active.text}
        </p>
        <Link
          to="/location"
          className="mt-6 inline-flex text-[0.72rem] tracking-[0.2em] text-accent underline-offset-8 hover:underline"
        >
          WHERE WE ARE
        </Link>
      </div>

      <div className="relative overflow-hidden bg-sand">
        <div className="relative h-[52vh] min-h-[20rem] w-full sm:h-[62vh]">
          {experiences.map((exp) => (
            <img
              key={exp.id}
              src={exp.image}
              alt={exp.imageNote}
              loading="lazy"
              width={1200}
              height={1100}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-[opacity,transform,clip-path] duration-[900ms] ease-[cubic-bezier(0.16,0.9,0.2,1)]",
                exp.id === activeId
                  ? "opacity-100 [clip-path:inset(0_0_0_0)] scale-100"
                  : "opacity-0 [clip-path:inset(0_0_0_22%)] scale-105",
              )}
            />
          ))}
        </div>
        <div className="flex items-baseline justify-between gap-4 px-4 py-4">
          <h3 className="font-display text-xl">{active.title}</h3>
          <p className="text-[0.68rem] text-muted-foreground">{active.imageNote}</p>
        </div>
      </div>
    </div>
  );
}
