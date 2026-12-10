"use client";

import { getLenisInstance } from "@/lib/lenis";
import type { ProjectScreenshot } from "@/lib/projects";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function Lightbox({
  screenshots,
  index,
  onClose,
  onStep,
}: {
  screenshots: ProjectScreenshot[];
  index: number;
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}) {
  const total = screenshots.length;
  const shot = screenshots[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const lenis = getLenisInstance();
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") onStep(-1);
      else if (event.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot ${index + 1} of ${total}: ${shot.label}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
      data-lenis-prevent
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-4 md:px-8">
        <p className="meta text-white/70">
          {pad(index + 1)} / {pad(total)}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-black"
          aria-label="Close gallery"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(event) => event.stopPropagation()}>
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.label}
          fill
          className="object-contain p-4 md:p-10"
          sizes="100vw"
          priority
        />
        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => onStep(-1)}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/50 transition-colors hover:bg-white hover:text-black md:left-6"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/50 transition-colors hover:bg-white hover:text-black md:right-6"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      <p className="meta border-t border-white/15 px-5 py-4 text-white/80 md:px-8">
        {shot.label}
      </p>
    </div>
  );
}

export function ProjectScreenshots({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const total = screenshots.length;

  const step = useCallback(
    (delta: -1 | 1) => {
      setOpen((current) =>
        current === null ? current : (current + delta + total) % total,
      );
    },
    [total],
  );
  const close = useCallback(() => setOpen(null), []);

  if (total === 0) return null;

  const perView = Math.min(3, total);
  const visible = Array.from({ length: perView }, (_, i) => (index + i) % total);

  const prev = () => setIndex((value) => (value - 1 + total) % total);
  const next = () => setIndex((value) => (value + 1) % total);

  return (
    <section className="border-b border-border">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 md:px-8">
        <p className="meta">/ Screenshots</p>
        <div className="flex items-center gap-3">
          <p className="meta text-muted">
            {pad(index + 1)} / {pad(total)}
          </p>
          <button
            type="button"
            onClick={prev}
            className="flex h-8 w-8 items-center justify-center border border-border transition-colors hover:bg-foreground hover:text-background"
            aria-label="Previous screenshots"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            className="flex h-8 w-8 items-center justify-center border border-border transition-colors hover:bg-foreground hover:text-background"
            aria-label="Next screenshots"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-3">
        {visible.map((shotIndex, i) => {
          const shot = screenshots[shotIndex];
          return (
            <figure
              key={`${shot.src}-${i}`}
              className={`border-border bg-card p-4 md:p-5 ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}
            >
              <button
                type="button"
                onClick={() => setOpen(shotIndex)}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-border/40 bg-surface-dark shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
                aria-label={`Open screenshot: ${shot.label}`}
              >
                <Image
                  src={shot.src}
                  alt={shot.label}
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="meta pointer-events-none absolute bottom-3 right-3 border border-white/30 bg-black/60 px-2 py-1 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  Enlarge ↗
                </span>
              </button>
              <figcaption className="meta mt-4 text-muted">
                <span className="mr-2">{pad(shotIndex + 1)}</span>
                {shot.label}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {open !== null ? (
        <Lightbox
          screenshots={screenshots}
          index={open}
          onClose={close}
          onStep={step}
        />
      ) : null}
    </section>
  );
}
