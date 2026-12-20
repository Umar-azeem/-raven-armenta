"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Building2, Calculator, Home, Play, TrendingUp } from "lucide-react";
import { brand } from "@/lib/brand";

export type LibraryVideo = {
  id: string; // YouTube video id
  title: string;
  description: string;
};

export const MORTGAGE_VIDEOS: LibraryVideo[] = [
  {
    id: "4pySLVBbG2A",
    title: "Introduction",
    description: "Meet Raven and learn how Your Loan Geek approaches every file.",
  },
  {
    id: "Whu_dSBTOy4",
    title: "Loan Process",
    description: "What happens from application to closing day, step by step.",
  },
  {
    id: "ib6lGe8rakU",
    title: "Mortgage Programs",
    description: "An overview of the loan programs available to California borrowers.",
  },
  {
    id: "UduNW6VYALM",
    title: "Conventional Loans",
    description: "How conventional financing works and who it fits best.",
  },
  {
    id: "w73MskXv9ws",
    title: "USDA Loans",
    description: "Zero-down financing for eligible rural and suburban properties.",
  },
  {
    id: "WRymiaP38Sc",
    title: "VA Loan Programs",
    description: "Benefits and requirements for veterans and active-duty buyers.",
  },
];

/* Site brand colours (same as globals.css) */
const NAVY = "#002779";
const PRIMARY = "#0042AE";
const BRIGHT = "#006BEC";

/* Floating brand icons – same motion-graphics style as the rest of the site */
const FLOATING = [
  { Icon: Home, x: "4%", y: "14%", delay: 0 },
  { Icon: Calculator, x: "92%", y: "10%", delay: 0.6 },
  { Icon: TrendingUp, x: "94%", y: "78%", delay: 1.2 },
  { Icon: Building2, x: "2%", y: "82%", delay: 1.8 },
];

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function VideoLibrary({
  videos = MORTGAGE_VIDEOS,
}: {
  videos?: LibraryVideo[];
}) {
  const [active, setActive] = useState(0);
  // Only autoplay once the visitor picks a video from the list.
  const [userPicked, setUserPicked] = useState(false);
  const current = videos[active];

  const select = (n: number) => {
    setActive(n);
    setUserPicked(true);
  };

  return (
    <section
      id="video-library"
      aria-labelledby="video-library-heading"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      {/* ---------- background graphics (white bg kept) ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(#0042AE12_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <svg
          className="absolute -right-24 top-0 h-[420px] w-[420px] opacity-[0.07]"
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="98" fill="none" stroke={PRIMARY} strokeWidth="1" />
          <circle cx="100" cy="100" r="70" fill="none" stroke={PRIMARY} strokeWidth="1" />
          <circle cx="100" cy="100" r="42" fill="none" stroke={PRIMARY} strokeWidth="1" />
        </svg>
        {FLOATING.map(({ Icon, x, y, delay }, i) => (
          <motion.div
            key={i}
            className="absolute hidden h-14 w-14 items-center justify-center rounded-2xl border border-[#0042AE]/15 bg-[#0042AE]/[0.06] shadow-lg backdrop-blur-md xl:flex"
            style={{ left: x, top: y }}
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.6, type: "spring" }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="h-6 w-6" style={{ color: PRIMARY }} />
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        {/* ---------- heading ---------- */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
        >
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 inline-flex items-center gap-3 rounded-full bg-[#EAF2FF] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em]"
            style={{ color: PRIMARY }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#006BEC] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#006BEC]" />
            </span>
            Video Library
          </motion.span>

          <h2
            id="video-library-heading"
            className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: NAVY, textShadow: "0 10px 30px rgba(0,66,174,0.15)" }}
          >
            Mortgage Basics,{" "}
            <span className="bg-gradient-to-r from-[#0042AE] to-[#006BEC] bg-clip-text text-transparent">
              Explained by Raven
            </span>
          </h2>

          {/* animated underline */}
          <motion.div
            className="mx-auto mt-4 h-1 rounded-full bg-gradient-to-r from-[#002779] via-[#0042AE] to-[#006BEC]"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          />

          <p className="mx-auto mt-5 max-w-xl text-sm text-slate-600 sm:text-base">
            Short videos that walk you through the loan process and the main programs, so
            you know what to expect before we talk.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-7">
          {/* ---------- player ---------- */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="group relative">
              {/* glowing gradient frame */}
              <div className="absolute -inset-[3px] rounded-[1.4rem] bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] opacity-80 blur-[2px] transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[#006BEC]/15 blur-3xl" />

              <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-[#001A52]">
                <AnimatePresence mode="wait">
                  <motion.iframe
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${current.id}?rel=0&modestbranding=1&playsinline=1${userPicked ? "&autoplay=1" : ""}`}
                    title={`${current.title} – ${brand.name}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </AnimatePresence>
              </div>

              {/* "Video x of y" badge */}
              <motion.span
                key={`badge-${active}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-4 right-5 rounded-full bg-gradient-to-r from-[#0042AE] to-[#006BEC] px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-[#0042AE]/30"
              >
                Video {active + 1} of {videos.length}
              </motion.span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-7 border-l-4 pl-4"
                style={{ borderColor: BRIGHT }}
                aria-live="polite"
              >
                <h3 className="text-xl font-bold" style={{ color: NAVY }}>
                  {current.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{current.description}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* ---------- playlist ---------- */}
          <motion.ol
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            aria-label="Video playlist"
            className="flex min-w-0 flex-col gap-3"
          >
            {videos.map((v, n) => {
              const isActive = n === active;
              return (
                <motion.li key={v.id} variants={itemVariants}>
                  <motion.button
                    type="button"
                    onClick={() => select(n)}
                    aria-current={isActive ? "true" : undefined}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl border bg-white p-2.5 text-left transition-[border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006BEC] ${
                      isActive
                        ? "border-[#0042AE] shadow-[0_10px_30px_-10px_rgba(0,66,174,0.45)]"
                        : "border-slate-200 hover:border-[#0042AE]/40 hover:shadow-[0_10px_25px_-12px_rgba(0,66,174,0.35)]"
                    }`}
                  >
                    {/* sliding active background */}
                    {isActive && (
                      <motion.span
                        layoutId="video-active-bg"
                        className="absolute inset-0 bg-gradient-to-r from-[#EAF2FF] via-white to-white"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="video-active-bar"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-[#0042AE] to-[#006BEC]"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}

                    <span className="relative aspect-video w-[110px] shrink-0 overflow-hidden rounded-lg bg-[#EAF2FF]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-[#001A52]/20 transition group-hover:bg-transparent">
                        {isActive ? (
                          <span className="relative grid h-7 w-7 place-items-center">
                            <span className="absolute inset-0 animate-ping rounded-full bg-[#006BEC]/60" />
                            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#0042AE] to-[#006BEC] text-white shadow-lg">
                              <Play className="ml-px h-3 w-3 fill-current" />
                            </span>
                          </span>
                        ) : (
                          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-[#0042AE] shadow transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-px h-3 w-3 fill-current" />
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="relative min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#006BEC]">
                        Video {n + 1}
                      </span>
                      <span className="block truncate text-sm font-bold" style={{ color: NAVY }}>
                        {v.title}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-500">
                        {v.description}
                      </span>
                    </span>
                  </motion.button>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}