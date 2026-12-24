import { site } from "@/lib/site";
import Reveal from "./Reveal";
import { Clock, Facebook, Instagram, Mail, Phone, Pin } from "./Icons";

export default function Contacts() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&z=16&output=embed`;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-cream/10 bg-ink py-24 text-cream sm:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{ background: "radial-gradient(50% 55% at 100% 0%, rgba(201,163,92,0.10), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-gold-2">
              <span className="inline-block h-px w-10 bg-gold/70" aria-hidden />
              Find us
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              On Marylebone <span className="italic text-gold-2">Lane</span>
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-cream/65">
              Tucked between a bookbinder and a florist, two minutes from Bond Street. Look for the brass
              flame above the door.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <ul className="divide-y divide-cream/10 border-y border-cream/10">
                <li className="flex items-start gap-5 py-6">
                  <Pin className="mt-1 shrink-0 text-gold-2" />
                  <div>
                    <p className="eyebrow text-cream/45">Address</p>
                    <p className="mt-2 font-display text-2xl leading-snug">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold-2 underline-offset-4 transition-colors hover:text-gold hover:underline"
                    >
                      Get directions <span aria-hidden>→</span>
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-5 py-6">
                  <Phone className="mt-1 shrink-0 text-gold-2" />
                  <div>
                    <p className="eyebrow text-cream/45">Telephone</p>
                    <p className="mt-2">
                      <a href={site.phoneHref} className="font-display text-2xl transition-colors hover:text-gold-2">
                        {site.phone}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-5 py-6">
                  <Mail className="mt-1 shrink-0 text-gold-2" />
                  <div>
                    <p className="eyebrow text-cream/45">Email</p>
                    <p className="mt-2">
                      <a
                        href={`mailto:${site.email}`}
                        className="font-display text-2xl break-all transition-colors hover:text-gold-2"
                      >
                        {site.email}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-5 py-6">
                  <Clock className="mt-1 shrink-0 text-gold-2" />
                  <div className="w-full">
                    <p className="eyebrow text-cream/45">Opening hours</p>
                    <dl className="mt-3 space-y-2 text-[0.95rem]">
                      {site.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                        >
                          <dt className="text-cream/70">{row.days}</dt>
                          <dd className={row.time === "Closed" ? "text-cream/45" : "text-cream/90 sm:text-right"}>
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex items-center gap-4">
                <span className="eyebrow text-cream/45">Follow</span>
                <span className="h-px w-8 bg-cream/20" aria-hidden />
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Maison Solène on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold-2"
                >
                  <Instagram />
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Maison Solène on Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold-2"
                >
                  <Facebook />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={140} className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-cream/15 bg-ink-2 sm:min-h-[460px]">
              <iframe
                title={`Google map showing ${site.name} at ${site.address.line1}, ${site.address.line2}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05] transition-all duration-700 hover:grayscale-0"
                style={{ border: 0 }}
                allowFullScreen
              />
              <div className="pointer-events-none absolute left-5 top-5 border border-cream/15 bg-ink/85 px-4 py-3 backdrop-blur-sm">
                <p className="font-display text-lg leading-none text-cream">{site.name}</p>
                <p className="mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-gold-2">
                  Marylebone · W1U 2NQ
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
