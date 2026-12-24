"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { galleryItems } from "@/lib/gallery";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import { ChevronLeft, ChevronRight, Close, Instagram } from "./Icons";

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback((dir: number) => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + dir + galleryItems.length) % galleryItems.length;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // Keep focus inside the lightbox controls.
        const focusables = Array.from(
          document.querySelectorAll<HTMLElement>("[data-lightbox] button"),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  const current = index !== null ? galleryItems[index] : null;

  return (
    <section id="gallery" className="relative overflow-hidden border-t border-cream/5 bg-ink-2 py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-4 text-gold-2">
              <span className="inline-block h-px w-10 bg-gold/70" aria-hidden />
              Gallery
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Evenings, <span className="italic text-gold-2">plated</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-sm">
            <p className="text-[0.98rem] leading-relaxed text-cream/60">
              A few frames from the room and the pass. Tap any photograph to see it full size —
              then come and see it in person.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <ul className="mt-12 grid auto-rows-[148px] grid-cols-2 gap-2 sm:auto-rows-[190px] sm:gap-3 lg:auto-rows-[205px] lg:grid-cols-4 xl:auto-rows-[235px]">
            {galleryItems.map((item, i) => (
              <li key={item.src} className={item.span}>
                <button
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setIndex(i);
                  }}
                  className="group relative h-full w-full overflow-hidden bg-ink-3 text-left"
                  aria-label={`Open photograph: ${item.caption}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
                  />
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden
                  />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-1.5 items-end justify-between gap-3 p-4 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                    <span className="font-display text-lg italic leading-tight text-cream [text-shadow:0_1px_12px_rgba(0,0,0,0.75)] sm:text-xl">
                      {item.caption}
                    </span>
                    <span
                      className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream/40 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                      </svg>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.26em] text-cream/60 transition-colors hover:text-gold-2"
          >
            <Instagram className="text-gold/80" />
            More evenings on Instagram
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && current && (
        <div
          className="fixed inset-0 z-[80] flex animate-fade-in items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph: ${current.caption}`}
          data-lightbox
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative flex max-h-full w-full max-w-5xl flex-col">
            <div className="mb-3 flex items-center justify-between text-cream/70">
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-gold-2">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold hover:text-gold-2"
                aria-label="Close photograph"
              >
                <Close />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-ink-2">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(min-width: 1024px) 80vw, 96vw"
                className="h-auto max-h-[68vh] w-auto max-w-full animate-fade-in object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-display text-xl italic text-cream/90">{current.caption}</p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold hover:text-gold-2"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-gold hover:text-gold-2"
                  aria-label="Next photograph"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
