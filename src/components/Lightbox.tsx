import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type LightboxImage = { src: string; alt: string };

export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const step = useCallback(
    (dir: number) => {
      if (index === null) return;
      onIndexChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose, step]);

  if (index === null) return null;
  const image = images[index];
  if (!image) return null;



  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col bg-[oklch(0.22_0.045_244_/_0.96)] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-xs tracking-[0.2em] text-[oklch(0.93_0.035_80_/_0.8)]">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="grid h-11 w-11 place-items-center rounded-full border border-[oklch(0.93_0.035_80_/_0.35)] text-[oklch(0.93_0.035_80)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-2 pb-6">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous image"
          className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-[oklch(0.93_0.035_80_/_0.16)] text-[oklch(0.93_0.035_80)]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-full max-w-full object-contain"
        />
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next image"
          className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-[oklch(0.93_0.035_80_/_0.16)] text-[oklch(0.93_0.035_80)]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <p className="px-4 pb-6 text-center text-xs text-[oklch(0.93_0.035_80_/_0.7)]">
        {image.alt}
      </p>
    </div>
  );
}
