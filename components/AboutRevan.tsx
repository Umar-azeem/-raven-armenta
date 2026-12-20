"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Gauge,
  MapPin,
  Play,
  Star,
  Timer,
} from "lucide-react";
import { brand } from "@/lib/brand";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const ABOUT_VIDEO_ID = "0BCbVhFh1PQ"; // https://youtu.be/0BCbVhFh1PQ

type Slide = {
  title: string;
  text: string;
  icon: React.ReactNode;
  image?: string;
};

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    className="h-9 w-9 fill-none stroke-white"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const SLIDES: Slide[] = [
  {
    title: "Down payment assistance",
    text: "Find programs that can help you get into a home sooner.",
    icon: icon(
      "M12 3v18M16 7.5c-.6-1.3-2-2-4-2-2.4 0-4 1.1-4 2.8 0 4 8.5 1.8 8.5 6 0 1.8-1.8 3-4.5 3-2.1 0-3.7-.8-4.3-2.2",
    ),
    image: "/img/ra3.jpeg",
  },
  {
    title: "Investor loans",
    text: "Financing options for rentals and investment properties.",
    icon: icon("M3 20h18M6 20V10h4v10M14 20V4h4v16"),
    image: "/img/ra4.png",
  },
];

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yourloangeek",
    d: "M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@YourLoanGeek",
    d: "M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.8 15.3V8.7l5.7 3.3z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/your_loan_geek/",
    d: "M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.2-3.2a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61574522675929",
    d: "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-1 .4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.6H7.6v3.3h2.8V22z",
  },
];

const POINTS = [
  "Honest guidance with no pressure",
  "Responsive communication at every step",
  "A clear path from first question to closing",
];

/* --- added from the old website --- */

const CREDENTIALS = [
  { label: "Full Name", value: "Raven Armenta" },
  { label: "Brand", value: "Your Loan Geek" },
  { label: "Company", value: "General Mortgage Capital Corporation (GMCC)" },
  { label: "NMLS ID", value: `#${brand.nmls}` },
  { label: "Licensed In", value: "California and Oregon" },
  { label: "Location", value: "Burlingame, California" },
];

const SPECIALTIES = [
  "Refinance & Cash-Out Refinance",
  "Jumbo Loans ($1M+ Average)",
  "DSCR & Investment Property Loans",
  "Construction Loans",
  "Self-Employed Borrower Programs",
  "Credit-Challenge Mortgage Solutions",
  "Non-Traditional Income Borrowers",
  "First-Time Homebuyers",
];

const STATS = [
  { Icon: Gauge, value: "$1M+", label: "Average Loan Size", sub: "Jumbo Specialist" },
  { Icon: Timer, value: "15 Days", label: "Fastest Close", sub: "Proven Speed" },
  { Icon: Star, value: "5★", label: "Client Rating", sub: "Google Verified" },
  { Icon: BadgeCheck, value: "CA & OR", label: "Licensed States", sub: "Bay Area HQ" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: d, ease: "easeOut" },
  }),
};

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown] as const;
}

/* ------------------------------------------------------------------ */
/* Your original image carousel (colours fixed to the site blues)     */
/* ------------------------------------------------------------------ */

function AboutRevan() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const go = useCallback(
    (n: number) => setI((n + SLIDES.length) % SLIDES.length),
    [],
  );

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, [paused, i]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="How Raven can help"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) =>
        e.key === "ArrowLeft"
          ? go(i - 1)
          : e.key === "ArrowRight"
            ? go(i + 1)
            : null
      }
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
        touchX.current = null;
      }}
      className="relative overflow-hidden rounded-3xl bg-[#002779] shadow-2xl shadow-[#002779]/30 outline-none focus-visible:ring-4 focus-visible:ring-[#006BEC]"
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.25,1)]"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {SLIDES.map((s, n) => (
          <div
            key={s.title}
            className="relative flex min-h-[400px] min-w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] p-8 pb-20 text-white md:aspect-[4/4.3] md:min-h-0"
            aria-hidden={n !== i}
          >
            {s.image && (
              <>
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover"
                  priority={n === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002779]/90 via-[#0042AE]/50 to-[#006BEC]/20" />
              </>
            )}
            <span className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
            <span className="pointer-events-none absolute -left-16 top-1/3 h-44 w-44 rounded-full bg-white/[.07]" />
            <div className="absolute left-8 top-8 z-10 grid h-16 w-16 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              {s.icon}
            </div>
            <div
              className={`relative z-10 transition-all delay-300 duration-700 ${n === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <h3 className="mb-2 font-serif text-3xl">{s.title}</h3>
              <p className="max-w-sm text-white/90">{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => go(i - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-[#002779] transition hover:scale-110"
      >
        ‹
      </button>
      <button
        onClick={() => go(i + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-[#002779] transition hover:scale-110"
      >
        ›
      </button>

      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center gap-2">
        {SLIDES.map((s, n) => (
          <button
            key={s.title}
            onClick={() => go(n)}
            aria-label={`Go to slide ${n + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${n === i ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Meet Raven" video (loads YouTube only after click = faster page)  */
/* ------------------------------------------------------------------ */

function AboutVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="group relative">
      <div className="absolute -inset-[3px] rounded-[1.6rem] bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] opacity-70 blur-[2px] transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-[#001A52]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${ABOUT_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="Meet Raven Armenta"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play video: Meet Raven Armenta"
            className="absolute inset-0 h-full w-full outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#006BEC]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${ABOUT_VIDEO_ID}/hqdefault.jpg`}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#001A52]/85 via-[#002779]/25 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
              <span className="absolute h-20 w-20 animate-ping rounded-full bg-white/25 [animation-duration:2.4s] motion-reduce:hidden" />
              <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-[#0042AE] shadow-2xl transition group-hover:scale-110">
                <Play className="ml-1 h-6 w-6 fill-current" />
              </span>
            </span>
            <span className="absolute bottom-4 left-5 text-left">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8DBBFF]">
                Watch the intro
              </span>
              <span className="block font-serif text-xl font-bold text-white">
                Meet Raven Armenta
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function AboutSection() {
  const [ref, shown] = useReveal<HTMLElement>();
  const reveal = `transition-all duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} motion-reduce:transition-none`;

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-slate-50 py-14 md:py-20"
    >
      {/* soft background graphics */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-0 h-[26rem] w-[26rem] rounded-full bg-[#006BEC]/10 blur-3xl" />
        <div className="absolute -left-32 bottom-20 h-[22rem] w-[22rem] rounded-full bg-[#0042AE]/10 blur-3xl" />
      </div>

      {/* ============ PART 1 — your original intro + carousel ============ */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className={reveal}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              className="mb-4 inline-block rounded-full bg-[#EAF2FF] px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#0042AE]"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              Your Loan Geek | GMCC
            </motion.span>

            <motion.h2
              className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-[#002779] sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              style={{ textShadow: "0 10px 30px rgba(0, 66, 174, 0.15)" }}
            >
              Hi, I’m <br />
              <span className="bg-gradient-to-r from-[#0042AE] to-[#006BEC] bg-clip-text text-transparent">
                Raven Armenta
              </span>
            </motion.h2>

            <motion.div
              className="mb-8 max-w-lg space-y-3 text-lg leading-relaxed text-[#0042AE] sm:text-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p>
                Personal mortgage guidance built around your goals. I help buyers,
                homeowners, and investors find clear mortgage options with support
                from someone who picks up and follows through.
              </p>
              <p>
                From your first question to final approval, I make the loan process
                easier to understand, so you always know what comes next.
              </p>
            </motion.div>
          </motion.div>

          <ul className="my-6 grid gap-2.5">
            {POINTS.map((p, n) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 + n * 0.1 }}
                className="flex items-start gap-2.5 text-slate-800"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#006BEC]" />
                {p}
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.linkedin.com/in/yourloangeek"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC] px-6 py-3 font-bold text-white shadow-lg shadow-[#0042AE]/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-[#006BEC]"
            >
              Connect with Raven
            </a>
            <div className="flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#0042AE]/15 bg-white text-[#0042AE] shadow-sm transition hover:-translate-y-1 hover:bg-[#0042AE] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={`${reveal} delay-200`}>
          <AboutRevan />
        </div>
      </div>

      {/* ============ PART 2 — added from the old website ============ */}
      <div className="relative mx-auto mt-16 grid max-w-6xl gap-10 px-5 md:mt-24 lg:grid-cols-2 lg:gap-12">
        {/* LEFT: story + credentials */}
        <div>
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#006BEC]"
          >
            <span className="h-px w-8 bg-[#006BEC]" /> About
          </motion.span>

          <motion.h3
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="font-serif text-3xl font-extrabold tracking-tight text-[#002779] sm:text-4xl"
          >
            About{" "}
            <span className="bg-gradient-to-r from-[#0042AE] to-[#006BEC] bg-clip-text text-transparent">
              Raven Armenta
            </span>
          </motion.h3>

          <motion.div
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-600"
          >
            <p>
              Hi, I&apos;m Raven Armenta, also known as{" "}
              <strong className="font-semibold text-[#0042AE]">Your Loan Geek</strong>,
              and I&apos;m so glad you&apos;re here. I&apos;m a California-based mortgage
              professional operating through General Mortgage Capital Corporation,
              proudly licensed in California and Oregon. I&apos;ve built my reputation as
              the lender people call when other lenders say no. Based in Burlingame,
              right in the heart of the Bay Area, I bring deep knowledge of
              California&apos;s high-value real estate market, where jumbo loans, complex
              income situations, and competitive offer environments are truly the norm,
              not the exception.
            </p>
            <p>
              What sets me apart isn&apos;t just product knowledge; it&apos;s a genuine
              problem-solving mindset. Every client file is approached with curiosity,
              creativity, and real care because I believe there is almost always a smart
              way to make a loan work when you look at it the right way. My approach is
              friendly, approachable, and educational. My goal is always to help you
              understand your options clearly so you can make the best decision for your
              financial future.
            </p>
            <p>
              There is zero pressure here, just real guidance and smart strategy from
              someone who truly cares about your success. Text, call, or DM me anytime
              for a free consultation, and follow along for more tips that help you make
              smart moves with your money.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.3}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-8 overflow-hidden rounded-[1.5rem] border border-[#0042AE]/10 bg-white shadow-[0_20px_60px_-30px_rgba(0,39,121,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-[#0042AE]/10 bg-gradient-to-r from-[#EAF2FF] to-white px-6 py-4">
              <Award className="h-5 w-5 text-[#0042AE]" />
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#002779]">
                Licensing &amp; Credentials
              </h4>
            </div>
            <dl className="divide-y divide-slate-100 px-6">
              {CREDENTIALS.map((c) => (
                <div
                  key={c.label}
                  className="grid grid-cols-[110px_1fr] gap-4 py-3 text-sm sm:grid-cols-[140px_1fr]"
                >
                  <dt className="text-slate-500">{c.label}</dt>
                  <dd className="font-semibold text-[#002779]">{c.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* RIGHT: video + specialties */}
        <div className="space-y-6">
          <motion.div
            variants={fadeUp}
            custom={0.15}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <AboutVideo />
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-[#006BEC]" />
              Meet Raven and hear how she approaches every loan file.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.25}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#001A52] via-[#002779] to-[#0042AE] p-6 text-white shadow-2xl shadow-[#002779]/30 sm:p-7"
          >
            <span aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[.07]" />
            <div className="relative">
              <h4 className="font-serif text-2xl font-bold">Core Specialties</h4>
              <p className="mt-1 text-sm text-white/70">
                Mortgage scenarios Raven handles exceptionally well
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {SPECIALTIES.map((s, n) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + n * 0.05 }}
                    className="flex items-center gap-2.5 rounded-xl bg-white/[.07] px-3.5 py-2.5 text-sm font-medium ring-1 ring-white/10 transition hover:bg-white/[.13]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8DBBFF]" />
                    {s}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ============ PART 3 — stats + location ============ */}
      <div className="relative mx-auto mt-10 max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map(({ Icon, value, label, sub }, n) => (
            <motion.div
              key={label}
              variants={fadeUp}
              custom={n * 0.08}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group rounded-[1.25rem] border border-[#0042AE]/10 bg-white p-5 text-center shadow-[0_15px_40px_-25px_rgba(0,39,121,0.4)] transition-colors hover:border-[#0042AE]/30"
            >
              <span className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-xl bg-[#EAF2FF] text-[#0042AE] transition group-hover:bg-[#0042AE] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-serif text-2xl font-extrabold text-[#002779] sm:text-3xl">
                {value}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-700">{label}</p>
              <p className="text-xs text-[#006BEC]">{sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-4 flex gap-4 rounded-[1.25rem] border border-[#0042AE]/10 bg-white p-5 shadow-[0_15px_40px_-25px_rgba(0,39,121,0.4)]"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#0042AE] to-[#006BEC] text-white">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-[#002779]">Burlingame, California · Bay Area</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Serving homebuyers and homeowners across the San Francisco Bay Area,
              greater California, and Oregon. Raven brings local market expertise that
              makes a real difference in competitive California real estate.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}