import { site } from "@/lib/site";
import { ArrowRight, Facebook, Instagram, Monogram } from "./Icons";

export default async function Footer() {
  "use cache";
  // Resolved once at build time so the static page never reads the clock during prerender.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream/10 bg-ink-2 text-cream">
      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3" aria-label={`${site.name} — back to top`}>
              <Monogram className="text-gold" />
              <span className="leading-none">
                <span className="block font-display text-[1.7rem] leading-none">{site.name}</span>
                <span className="mt-1 block text-[0.56rem] font-medium uppercase tracking-[0.42em] text-gold/90">
                  Marylebone · London
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-cream/55">
              {site.tagline} A candlelit room of forty seats, open Tuesday to Sunday, two minutes from Bond
              Street.
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maison Solène on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-gold hover:text-gold-2"
              >
                <Instagram />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maison Solène on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-gold hover:text-gold-2"
              >
                <Facebook />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="eyebrow text-gold/80">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.95rem] text-cream/65">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-gold-2">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#reservation" className="transition-colors hover:text-gold-2">
                  Reservations
                </a>
              </li>
            </ul>
          </nav>

          {/* Visit */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-gold/80">Visit</p>
            <address className="mt-5 space-y-1 text-[0.95rem] not-italic leading-relaxed text-cream/65">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
            </address>
            <p className="mt-4 space-y-1 text-[0.95rem] text-cream/65">
              <a href={site.phoneHref} className="block transition-colors hover:text-gold-2">
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block whitespace-nowrap text-[0.8rem] tracking-tight transition-colors hover:text-gold-2"
              >
                {site.email}
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-gold/80">Hours</p>
            <dl className="mt-5 space-y-3 text-[0.82rem]">
              {site.hours.map((row) => (
                <div key={row.days} className="flex items-baseline justify-between gap-4 border-b border-cream/8 pb-2.5 last:border-b-0">
                  <dt className="text-cream/55">{row.days}</dt>
                  <dd className={row.time === "Closed" ? "text-cream/35" : "text-right text-cream/85"}>
                    {row.time}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="#reservation"
              className="group mt-6 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold-2 transition-colors hover:text-gold"
            >
              Book a table
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-7 text-[0.72rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="max-w-md leading-relaxed sm:text-right">
            Demonstration website · Photography from Unsplash · Menu, prices and availability are examples.
          </p>
        </div>
      </div>
    </footer>
  );
}
