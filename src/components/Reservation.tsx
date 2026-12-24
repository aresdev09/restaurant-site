"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import { Calendar, Check, Clock, Mail, Phone, Users } from "./Icons";

type Fields = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  party: string;
  notes: string;
};

type FieldName = keyof Fields;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", date: "", time: "", party: "", notes: "" };

const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30",
  "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00",
];

const PARTY_SIZES = ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests", "7+ guests"];

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

function validate(name: FieldName, value: string): string {
  const v = value.trim();
  switch (name) {
    case "name":
      if (!v) return "Please tell us your name.";
      if (v.length < 2) return "That name looks a little short.";
      return "";
    case "phone":
      if (!v) return "A phone number lets us confirm your table.";
      if (!/^[+\d][\d\s().-]{6,18}$/.test(v)) return "Please enter a valid phone number, e.g. +44 20 7946 0821.";
      return "";
    case "email":
      if (!v) return "We send the confirmation by email.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please double-check your email address.";
      return "";
    case "date": {
      if (!v) return "Choose a date for your visit.";
      if (v < todayISO()) return "Please pick today or a future date.";
      const [y, m, d] = v.split("-").map(Number);
      const chosen = new Date(y, m - 1, d);
      if (chosen.getDay() === 1) return "We're closed on Mondays — please choose Tuesday to Sunday.";
      return "";
    }
    case "time":
      if (!v) return "Choose a seating time.";
      return "";
    case "party":
      if (!v) return "How many will be dining?";
      return "";
    default:
      return "";
  }
}

export default function Reservation() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [reference, setReference] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const setField = (name: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) || undefined }));
    }
  };

  const onBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, values[name]) || undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Errors = {};
    (Object.keys(values) as FieldName[]).forEach((key) => {
      if (key === "notes") return;
      const msg = validate(key, values[key]);
      if (msg) nextErrors[key] = msg;
    });
    setErrors(nextErrors);
    setTouched({ name: true, phone: true, email: true, date: true, time: true, party: true });

    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find((k) => nextErrors[k]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    setStatus("sending");
    // Demo endpoint: nothing leaves the browser. Swap for your serverless handler / Formspree URL.
    window.setTimeout(() => {
      setReference(`MS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
      setStatus("success");
    }, 700);
  };

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const firstName = useMemo(() => values.name.trim().split(/\s+/)[0] || "guest", [values.name]);

  const describedBy = (name: FieldName) => (errors[name] ? `err-${name}` : undefined);

  return (
    <section id="reservation" className="relative overflow-hidden bg-cream text-ink">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(70% 60% at 0% 10%, rgba(201,163,92,0.22), transparent 60%), radial-gradient(55% 50% at 100% 100%, rgba(185,97,59,0.10), transparent 65%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[88rem] gap-14 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-20 lg:px-12 lg:py-36">
        {/* Left: editorial + details */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-ember">
              <span className="inline-block h-px w-10 bg-ember/60" aria-hidden />
              Reservations
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Your table is
              <br />
              <span className="italic text-ember">waiting.</span>
            </h2>
            <p className="mt-7 max-w-md text-[1.02rem] leading-[1.8] text-ink/75">
              We open tables sixty days ahead. Dinner is served from 17:30, with lunch on Friday, Saturday
              and Sunday. For parties of seven or more — or the private room for twelve — write to us
              directly and we&rsquo;ll take care of the rest.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-10 space-y-5 border-t border-ink/15 pt-8 text-[0.95rem]">
              <li className="flex items-start gap-4">
                <Clock className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-ink/55">Opening hours</p>
                  <p className="mt-1 leading-relaxed text-ink/80">
                    Tuesday – Sunday · Lunch from 12:00 · Dinner from 17:30
                    <br />
                    <span className="text-ink/55">Closed Mondays</span>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-ink/55">Call us</p>
                  <p className="mt-1">
                    <a href={site.phoneHref} className="text-ink/85 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ember">
                      {site.phone}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-ink/55">Private dining</p>
                  <p className="mt-1">
                    <a href={`mailto:${site.email}`} className="text-ink/85 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ember">
                      {site.email}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Right: form card */}
        <Reveal delay={100} className="lg:col-span-7">
          <div className="border border-ink/10 bg-[#fbf7f0] p-6 shadow-[0_30px_70px_-35px_rgba(12,10,8,0.35)] sm:p-10">
            {status === "success" ? (
              <div className="animate-pop">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-gold/15 text-ember">
                  <Check className="h-6 w-6" />
                </div>
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="mt-6 font-display text-[2.1rem] leading-tight outline-none sm:text-[2.5rem]"
                >
                  Thank you, {firstName} — your request is in.
                </h3>
                <p className="mt-3 max-w-lg leading-relaxed text-ink/70">
                  We&rsquo;ll confirm your table by email and text within the hour during opening hours.
                </p>

                <dl className="mt-8 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3">
                  <div className="bg-[#fbf7f0] p-4">
                    <dt className="text-[0.6rem] font-medium uppercase tracking-[0.26em] text-ink/50">Date</dt>
                    <dd className="mt-1.5 font-display text-xl leading-snug">{formatDate(values.date)}</dd>
                  </div>
                  <div className="bg-[#fbf7f0] p-4">
                    <dt className="text-[0.6rem] font-medium uppercase tracking-[0.26em] text-ink/50">Time</dt>
                    <dd className="mt-1.5 font-display text-xl">{values.time}</dd>
                  </div>
                  <div className="bg-[#fbf7f0] p-4">
                    <dt className="text-[0.6rem] font-medium uppercase tracking-[0.26em] text-ink/50">Party</dt>
                    <dd className="mt-1.5 font-display text-xl">{values.party}</dd>
                  </div>
                </dl>

                <p className="mt-5 text-sm text-ink/65">
                  Reference <span className="font-medium tracking-[0.14em] text-ink">{reference}</span>
                  {values.notes.trim() && (
                    <>
                      <br />
                      <span className="text-ink/50">Your note:</span> {values.notes.trim()}
                    </>
                  )}
                </p>

                <div className="mt-8 flex flex-col gap-3 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[0.78rem] leading-relaxed text-ink/50">
                    Demo form — no table has been reserved and no data was sent.
                  </p>
                  <button type="button" onClick={reset} className="btn btn-dark shrink-0 !px-7">
                    Make another request
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Table reservation request">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.9rem] leading-none sm:text-[2.1rem]">Request a table</h3>
                  <p className="text-[0.62rem] font-medium uppercase tracking-[0.26em] text-ink/60">
                    Takes under a minute
                  </p>
                </div>

                <div className="mt-9 grid gap-x-7 gap-y-7 sm:grid-cols-6">
                  {/* Name */}
                  <div className="sm:col-span-6">
                    <label htmlFor="res-name" className="field-label">
                      Full name
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alexandra Whitmore"
                      value={values.name}
                      onChange={(e) => setField("name", e.target.value)}
                      onBlur={() => onBlur("name")}
                      aria-invalid={errors.name ? "true" : undefined}
                      aria-describedby={describedBy("name")}
                      className="field"
                      required
                    />
                    {errors.name && (
                      <p id="err-name" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="sm:col-span-3">
                    <label htmlFor="res-phone" className="field-label">
                      Phone
                    </label>
                    <input
                      id="res-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+44 20 7946 0821"
                      value={values.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      onBlur={() => onBlur("phone")}
                      aria-invalid={errors.phone ? "true" : undefined}
                      aria-describedby={describedBy("phone")}
                      className="field"
                      required
                    />
                    {errors.phone && (
                      <p id="err-phone" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-3">
                    <label htmlFor="res-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => setField("email", e.target.value)}
                      onBlur={() => onBlur("email")}
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={describedBy("email")}
                      className="field"
                      required
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Date */}
                  <div className="sm:col-span-2">
                    <label htmlFor="res-date" className="field-label">
                      Date
                    </label>
                    <input
                      id="res-date"
                      name="date"
                      type="date"
                      onFocus={(e) => {
                        // Set the browser's min picker date at interaction time (avoids clock reads while prerendering).
                        e.currentTarget.min = todayISO();
                      }}
                      value={values.date}
                      onChange={(e) => setField("date", e.target.value)}
                      onBlur={() => onBlur("date")}
                      aria-invalid={errors.date ? "true" : undefined}
                      aria-describedby={describedBy("date")}
                      className="field"
                      required
                    />
                    {errors.date && (
                      <p id="err-date" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Time */}
                  <div className="sm:col-span-2">
                    <label htmlFor="res-time" className="field-label">
                      Time
                    </label>
                    <select
                      id="res-time"
                      name="time"
                      value={values.time}
                      onChange={(e) => setField("time", e.target.value)}
                      onBlur={() => onBlur("time")}
                      aria-invalid={errors.time ? "true" : undefined}
                      aria-describedby={describedBy("time")}
                      className="field"
                      required
                    >
                      <option value="">Select a seating</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p id="err-time" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.time}
                      </p>
                    )}
                  </div>

                  {/* Party */}
                  <div className="sm:col-span-2">
                    <label htmlFor="res-party" className="field-label">
                      Party size
                    </label>
                    <select
                      id="res-party"
                      name="party"
                      value={values.party}
                      onChange={(e) => setField("party", e.target.value)}
                      onBlur={() => onBlur("party")}
                      aria-invalid={errors.party ? "true" : undefined}
                      aria-describedby={describedBy("party")}
                      className="field"
                      required
                    >
                      <option value="">How many guests?</option>
                      {PARTY_SIZES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {errors.party && (
                      <p id="err-party" className="mt-1.5 text-[0.8rem] text-[#a33a24]">
                        {errors.party}
                      </p>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="sm:col-span-6">
                    <label htmlFor="res-notes" className="field-label">
                      Notes <span className="normal-case tracking-normal text-ink/50">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      name="notes"
                      rows={3}
                      maxLength={400}
                      placeholder="Allergies, a celebration, a quiet corner…"
                      value={values.notes}
                      onChange={(e) => setField("notes", e.target.value)}
                      className="field field-box mt-2 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-dark mt-9 w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <span
                        className="inline-block h-3.5 w-3.5 animate-spin rounded-full border border-cream/40 border-t-cream"
                        aria-hidden
                      />
                      Holding your table…
                    </>
                  ) : (
                    <>
                      Request reservation
                      <Calendar />
                    </>
                  )}
                </button>

                <p className="mt-4 flex items-start gap-2 text-[0.78rem] leading-relaxed text-ink/50">
                  <span className="mt-[0.42rem] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
                  <span>
                    <strong className="font-medium text-ink/70">Demo form.</strong> Your details are validated in
                    the browser and are never sent or stored — no table is actually reserved.
                  </span>
                </p>
              </form>
            )}
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ink/55 sm:text-[0.62rem] sm:tracking-[0.26em]">
            <Users className="h-4 w-4" /> Walk-ins welcome at the bar · Tue – Sun
          </p>
        </Reveal>
      </div>
    </section>
  );
}
