"use client";

import { useCallback, useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Close, MenuIcon, Monogram, Phone } from "./Icons";

const sectionIds = ["about", "menu", "gallery", "reservation", "contact"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      // Lightweight scroll-spy: the last section whose top has passed the header.
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-cream/10 bg-ink/90 py-3 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/60 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3 text-cream"
          aria-label={`${site.name} — back to top`}
          onClick={close}
        >
          <Monogram className="text-gold transition-transform duration-500 group-hover:rotate-6" />
          <span className="leading-none">
            <span className="block font-display text-[1.45rem] leading-[1] tracking-[0.02em] sm:text-[1.6rem]">
              {site.name}
            </span>
            <span className="mt-[3px] block text-[0.56rem] font-medium uppercase tracking-[0.42em] text-gold/90">
              Marylebone · London
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-300 hover:text-gold-2 ${
                  isActive ? "text-gold-2" : "text-cream/80"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-500 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
          <a href={site.phoneHref} className="ml-2 text-cream/70 transition-colors hover:text-gold-2" aria-label={`Call ${site.name} on ${site.phone}`}>
            <Phone />
          </a>
          <a href="#reservation" className="btn btn-gold !px-6 !py-3 text-[0.65rem]">
            Book a table
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center text-cream transition-colors hover:text-gold-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <Close /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 top-[72px] z-40 flex flex-col bg-ink/98 px-6 pb-10 pt-8 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col divide-y divide-cream/10 border-y border-cream/10">
          {site.nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="flex items-baseline justify-between py-5 font-display text-3xl text-cream transition-colors hover:text-gold-2"
            >
              {item.label}
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-gold/70">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto space-y-5 pt-10">
          <a href="#reservation" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-gold w-full">
            Book a table
          </a>
          <div className="space-y-1 text-sm text-cream/60">
            <p>{site.address.line1}, {site.address.line2}</p>
            <p>
              <a href={site.phoneHref} tabIndex={open ? 0 : -1} className="hover:text-gold-2">
                {site.phone}
              </a>
            </p>
            <p className="pt-1 text-[0.65rem] uppercase tracking-[0.28em] text-gold/70">Tue – Sun · Dinner from 17:30</p>
          </div>
        </div>
      </div>
    </header>
  );
}
