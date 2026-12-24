import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowRight } from "./Icons";

const marqueeItems = [
  "Seasonal European cooking",
  "Oak-fired grill",
  "Forty candlelit seats",
  "Low-intervention cellar",
  "Seven-course tasting menu",
  "Private dining room",
];

export default function Hero() {
  return (
    <>
      <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
        <Image
          src="/images/hero.jpg"
          alt="A candlelit table at Maison Solène set with a plated dish, glasses of wine and warm bread"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="-z-20 animate-kenburns object-cover object-center"
        />
        {/* Layered veils keep type legible while letting the photograph glow through */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/30 to-ink" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" aria-hidden />
        <div className="texture-lines absolute inset-0 -z-10 opacity-40" aria-hidden />

        <div className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-end px-5 pb-10 pt-36 sm:px-8 sm:pb-14 lg:px-12">
          <div className="max-w-3xl">
            <p
              className="eyebrow flex animate-fade-up items-center gap-4 text-gold-2"
              style={{ animationDelay: "120ms" }}
            >
              <span className="inline-block h-px w-10 bg-gold/70" aria-hidden />
              Est. {site.founded} · Wood fire &amp; season
            </p>

            <h1 className="mt-6 font-display text-[clamp(3.6rem,12vw,9.5rem)] leading-[0.86] tracking-[-0.02em] text-cream">
              <span className="block animate-fade-up" style={{ animationDelay: "220ms" }}>
                Maison
              </span>
              <span
                className="block animate-fade-up italic text-gold-2"
                style={{ animationDelay: "340ms" }}
              >
                Solène
              </span>
            </h1>

            <p
              className="mt-7 max-w-xl animate-fade-up text-pretty text-[1.05rem] font-light leading-relaxed text-cream/85 sm:text-lg"
              style={{ animationDelay: "460ms" }}
            >
              Seasonal European cooking over open flame — seven courses, forty seats, and a cellar of
              growers we know by name.
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "580ms" }}
            >
              <a href="#reservation" className="btn btn-gold group !px-8">
                Book a table
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#menu" className="btn btn-ghost !px-8">
                Explore the menu
              </a>
            </div>
          </div>

          {/* Bottom facts strip */}
          <dl
            className="mt-14 grid animate-fade-up grid-cols-1 gap-px border-t border-cream/15 pt-6 text-cream/75 sm:grid-cols-3 sm:divide-x sm:divide-cream/15"
            style={{ animationDelay: "700ms" }}
          >
            <div className="flex items-baseline gap-3 py-1 sm:pr-6">
              <dt className="eyebrow shrink-0 text-gold/80">Hours</dt>
              <dd className="text-sm font-light">Tue – Sun · from 17:30</dd>
            </div>
            <div className="flex items-baseline gap-3 py-1 sm:px-6">
              <dt className="eyebrow shrink-0 text-gold/80">Address</dt>
              <dd className="text-sm font-light">27 Marylebone Lane, W1U</dd>
            </div>
            <div className="flex items-baseline gap-3 py-1 sm:pl-6">
              <dt className="eyebrow shrink-0 text-gold/80">Tasting</dt>
              <dd className="text-sm font-light">Seven courses · £85 per guest</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Marquee ribbon */}
      <div className="relative overflow-hidden border-y border-gold/20 bg-ink-2 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee items-center gap-0 whitespace-nowrap will-change-transform">
          {[0, 1].map((pass) => (
            <div key={pass} className="flex items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${pass}-${item}`}
                  className="flex items-center gap-8 px-8 font-display text-lg italic tracking-wide text-cream/70 sm:text-xl"
                >
                  {item}
                  <span className="text-gold/70 not-italic">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
