import Image from "next/image";
import Reveal from "./Reveal";
import { Quote } from "./Icons";

const stats = [
  { value: "2014", label: "Year opened" },
  { value: "40", label: "Candlelit seats" },
  { value: "22", label: "Farms & boats" },
  { value: "7", label: "Cuisine courses" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream text-ink">
      {/* warm wash */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(80% 60% at 85% 0%, rgba(201,163,92,0.22), transparent 60%), radial-gradient(60% 50% at 0% 100%, rgba(185,97,59,0.10), transparent 65%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[88rem] gap-16 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-20 lg:px-12 lg:py-36">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-ember">
              <span className="inline-block h-px w-10 bg-ember/60" aria-hidden />
              Our story
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              A room built around
              <br />
              the <span className="italic text-ember">fire.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 space-y-5 text-[1.02rem] leading-[1.8] text-ink/75">
              <p>
                Maison Solène began in 2014 as a twelve-seat counter in a Marylebone mews, opened by chef
                Élise Marchand and sommelier Théo Laurent with an oak grill, a borrowed wine list and a
                stubborn belief that dinner should feel like being let in on a secret.
              </p>
              <p>
                A decade on, the room has grown — forty seats, a private table for twelve, four hundred
                small-grower bottles in the cellar — but the kitchen has not moved an inch. We buy from two
                dozen farms and day boats within a morning&rsquo;s drive, cook everything over oak and
                charcoal, and let the seasons write the menu.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <blockquote className="mt-9 border-l-2 border-gold pl-6">
              <Quote className="text-gold/80" />
              <p className="mt-3 font-display text-[1.55rem] italic leading-snug text-ink/90">
                &ldquo;If it doesn&rsquo;t taste of where it came from, it doesn&rsquo;t leave the pass.&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="h-px w-7 bg-ink/30" aria-hidden />
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ink/60">
                  Élise Marchand · Chef-patronne
                </span>
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-11 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-ink/15 pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl leading-none text-ink">{stat.value}</span>
                    <span className="mt-2 block text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink/55">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Photo collage */}
        <div className="grid grid-cols-5 content-start gap-3 sm:gap-4 lg:col-span-6 xl:col-span-7">
          <Reveal className="col-span-3">
            <figure className="group relative overflow-hidden bg-ink/5">
              <Image
                src="/images/about-chef.jpg"
                alt="Chef Élise Marchand in her whites, finishing a plate under the brass pass at Maison Solène"
                width={1600}
                height={2463}
                sizes="(min-width: 1024px) 34vw, 58vw"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pb-4 pt-16 text-[0.62rem] font-medium uppercase tracking-[0.26em] text-cream/90">
                Élise Marchand · Chef-patronne
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="col-span-2" delay={140}>
            <figure className="group h-full overflow-hidden bg-ink/5">
              <Image
                src="/images/about-craft.jpg"
                alt="A chef's hands finely chopping fresh herbs with a knife on a pale board beside wild mushrooms"
                width={1600}
                height={2400}
                sizes="(min-width: 1024px) 23vw, 38vw"
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            </figure>
          </Reveal>

          <Reveal className="col-span-5" delay={220}>
            <figure className="group relative overflow-hidden bg-ink/5">
              <Image
                src="/images/about-dining.jpg"
                alt="The dark timber dining room at Maison Solène, glowing with pendant lamps and laid tables"
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 56vw, 94vw"
                className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] sm:aspect-[21/9]"
              />
              <figcaption className="absolute bottom-4 right-4 hidden bg-ink/70 px-4 py-2 text-[0.6rem] font-medium uppercase tracking-[0.26em] text-cream backdrop-blur-sm sm:block">
                The dining room, seven o&rsquo;clock
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
