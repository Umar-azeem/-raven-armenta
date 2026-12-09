"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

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
    title: "Buying a home",
    text: "Know your budget and your options before you start touring.",
    icon: icon("M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"),
    image: "/img/ra2.jpg",
  },
  {
    title: "Refinancing",
    text: "Lower your payment, shorten your term, or tap your equity.",
    icon: icon("M20 12a8 8 0 11-2.3-5.7M20 4v5h-5"),
    image: "/img/ra1.jpg",
  },
  {
    title: "Down payment assistance",
    text: "Find programs that can help you get into a home sooner.",
    icon: icon("M12 3v18M16 7.5c-.6-1.3-2-2-4-2-2.4 0-4 1.1-4 2.8 0 4 8.5 1.8 8.5 6 0 1.8-1.8 3-4.5 3-2.1 0-3.7-.8-4.3-2.2",),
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
      className="relative overflow-hidden rounded-3xl bg-brand-900 shadow-2xl shadow-brand-900/30 outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.25,1)]"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {SLIDES.map((s, n) => (
          <div
            key={s.title}
            className="relative flex min-h-[400px] min-w-full flex-col justify-end overflow-hidden bg-brand-gradient p-8 pb-20 text-white md:aspect-[4/4.3] md:min-h-0"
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
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-700/50 to-brand-500/20" />
              </>
            )}
            <span className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
            <span className="pointer-events-none absolute -left-16 top-1/3 h-44 w-44 rounded-full bg-white/[.07]" />
            <div className="absolute left-8 top-8 z-10 grid h-16 w-16 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              {s.icon}
            </div>
            <div
              className={`relative z-10 transition-all duration-700 delay-300 ${n === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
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
        className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-brand-900 transition hover:scale-110"
      >
        ‹
      </button>
      <button
        onClick={() => go(i + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-brand-900 transition hover:scale-110"
      >
        ›
      </button>

      <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center gap-2">
        {SLIDES.map((s, n) => (
          <button
            key={s.title}
            onClick={() => go(n)}
            aria-label={`Go to slide ${n + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${n === i ? "w-8 bg-amber-400" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const [ref, shown] = useReveal<HTMLElement>();
  const reveal = `transition-all duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} motion-reduce:transition-none`;

  return (
    <section
      id="about"
      ref={ref}
      className="bg-slate-50 py-14 md:py-20 dark:bg-slate-950"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className={reveal}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.span
              className="inline-block px-4 text-[#0042AE]  py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-semibold tracking-wider uppercase mb-4"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              Your Loan Geek | GMCC
            </motion.span>

            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              style={{
                textShadow: "0 10px 30px rgba(0, 66, 174, 30.15)",
              }}
            >
              Hi, I’m <br />
              <span className="bg-clip-text text-[#0042AE] text-transparent bg-gradient-to-r from-[#0042AE] to-[#006BEC]">
                Raven Armenta....
              </span>
            </motion.h2>

            <motion.p
              className="text-lg sm:text-xl  max-w-lg text-[#0042AE] leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Personal mortgage guidance built around your goals. I help buyers,
              homeowners, and investors find clear mortgage options with support
              from someone who picks up and follows through.
              <p >
                From your first question to final approval, I make the loan
                process easier to understand, so you always know what comes
                next.
              </p>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
            </motion.div>
          </motion.div>
          <ul className="my-6 grid gap-2.5  rounded-2xl">
            {POINTS.map((p) => (
              <li
                key={p}
                className="flex items-start  rounded-2xl gap-2.5 text-slate-800 dark:text-slate-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="mt-1 h-5 w-5 flex-none fill-none stroke-brand-500"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {p}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center rounded-2xl gap-3">
            <a
              href="https://www.linkedin.com/in/yourloangeek"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl text-[#0042AE] bg-brand-gradient px-6 py-3 border border-blue-500/40 font-bold transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/40 focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              Connect with Raven
            </a>
            <div className="flex gap-2.5 ">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-11 w-11 bg-[#006BEC] place-items-center rounded-full border border-brand-500/20 text-brand-900 transition hover:-translate-y-1 hover:bg-brand-gradient hover:text-white dark:bg-slate-900 dark:text-white"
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
    </section>
  );
}
