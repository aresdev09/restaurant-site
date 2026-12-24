"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { menuCategories } from "@/lib/menu";
import Reveal from "./Reveal";

export default function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = menuCategories.length - 1;
    let next = index;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActiveId(menuCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="menu" className="relative overflow-hidden bg-ink py-24 text-cream sm:py-32">
      <div className="texture-lines pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        aria-hidden
        style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(201,163,92,0.12), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-4 text-gold-2">
              <span className="inline-block h-px w-10 bg-gold/70" aria-hidden />
              Autumn menu
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Written by <span className="italic text-gold-2">the season</span>
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-cream/65">
              The à la carte changes as the growers deliver. Seven courses, chosen by the kitchen, are
              £85 per guest — matched with a wine flight for £45.
            </p>
          </Reveal>

          <Reveal delay={120} className="shrink-0">
            <a href="#reservation" className="btn btn-ghost">
              Reserve a table
            </a>
          </Reveal>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-14 flex justify-between gap-0 overflow-x-auto border-b border-cream/12 pb-px sm:justify-start sm:gap-2"
        >
          {menuCategories.map((category, index) => {
            const selected = category.id === activeId;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`${baseId}-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${category.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`relative shrink-0 whitespace-nowrap px-2 pb-4 pt-2 font-display text-[1.15rem] transition-colors duration-300 min-[420px]:px-4 min-[420px]:text-xl sm:px-7 sm:text-[1.7rem] ${
                  selected ? "text-gold-2" : "text-cream/50 hover:text-cream/85"
                }`}
              >
                {category.label}
                <span
                  className={`absolute inset-x-4 -bottom-px h-[2px] origin-left bg-gold transition-transform duration-500 ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          key={active.id}
          id={`${baseId}-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="mt-10 grid animate-fade-in gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14"
        >
          {/* Featured dish */}
          <div className="lg:order-2 lg:col-span-5">
            <figure className="group relative overflow-hidden border border-cream/10 bg-ink-2">
              <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[16/9] lg:aspect-[4/5]">
                <Image
                  src={active.featured.image}
                  alt={active.featured.alt}
                  width={active.featured.width}
                  height={active.featured.height}
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" aria-hidden />
                <span className="eyebrow absolute left-5 top-5 border border-gold/40 bg-ink/60 px-3 py-1.5 !text-[0.58rem] text-gold-2 backdrop-blur-sm">
                  Signature
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="font-display text-[1.9rem] leading-tight text-cream sm:text-[2.1rem]">
                    {active.featured.dish}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/80">{active.featured.note}</p>
                </figcaption>
              </div>
            </figure>
            <p className="mt-4 hidden items-center justify-between text-[0.65rem] uppercase tracking-[0.24em] text-cream/40 lg:flex">
              <span>Dish of the moment</span>
              <span className="text-gold/60">— {active.label} —</span>
            </p>
          </div>

          {/* Dish list */}
          <div className="lg:order-1 lg:col-span-7">
            <p className="mb-8 font-display text-xl italic leading-relaxed text-cream/60 sm:text-[1.35rem]">
              {active.tagline}
            </p>

            <ul className="space-y-0">
              {active.dishes.map((dish) => (
                <li key={dish.name} className="group border-b border-cream/10 py-6 first:pt-0 last:border-b-0">
                  <div className="flex items-baseline gap-x-3">
                    <h3 className="flex-1 font-display text-[1.45rem] leading-snug text-cream transition-colors duration-300 group-hover:text-gold-2 sm:flex-none sm:text-[1.6rem]">
                      {dish.name}
                    </h3>
                    <span className="leader hidden sm:block" aria-hidden />
                    <span className="shrink-0 font-display text-[1.4rem] text-gold-2">{dish.price}</span>
                  </div>
                  <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-cream/65">{dish.description}</p>
                  {(dish.tag || dish.signature) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dish.signature && (
                        <span className="inline-flex items-center gap-1.5 border border-gold/40 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-gold-2">
                          <span aria-hidden>✦</span> Chef&rsquo;s signature
                        </span>
                      )}
                      {dish.tag && (
                        <span className="inline-flex items-center border border-cream/15 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-cream/60">
                          {dish.tag}
                        </span>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Small print */}
        <Reveal className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-7 text-[0.8rem] leading-relaxed text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Please let us know about allergies and dietary needs when booking — the kitchen will adapt every
            course. Dishes may contain nuts, gluten, dairy and fish.
          </p>
          <p className="shrink-0 text-[0.65rem] uppercase tracking-[0.24em] text-cream/50">
            £85 tasting menu · £45 wine flight
          </p>
        </Reveal>
      </div>
    </section>
  );
}
