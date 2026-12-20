"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, FileSearch } from "lucide-react";
import { useSchedule } from "./ScheduleModal";

const MORTGAGE_REVIEW_URL = "https://www.gmccloan.com/RavenArmenta.html";

export default function CtaBanner() {
  const { open } = useSchedule();

  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#001A52] via-[#002779] to-[#0042AE] px-6 py-14 text-center text-white shadow-[0_40px_90px_-30px_rgba(0,39,121,0.7)] sm:px-12 md:py-20"
      >
        {/* graphics */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          <motion.div
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#006BEC]/40 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#0042AE]/50 blur-3xl"
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <svg className="absolute -left-10 top-6 h-48 w-48 opacity-10" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="96" fill="none" stroke="#fff" />
            <circle cx="100" cy="100" r="66" fill="none" stroke="#fff" />
          </svg>
        </div>

        <div className="relative">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#BFD7FF] ring-1 ring-white/15"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EA2FF] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5EA2FF]" />
            </span>
            Free consultation
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl md:text-5xl"
          >
            Ready to find your{" "}
            <span className="bg-gradient-to-r from-[#8DBBFF] to-white bg-clip-text text-transparent">
              mortgage solution?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-4 max-w-xl text-white/75 sm:text-lg"
          >
            Whether it&apos;s a straightforward purchase or a complex refinance, let&apos;s talk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <motion.button
              type="button"
              onClick={open}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-7 py-3.5 font-bold text-[#0042AE] shadow-xl shadow-black/20 sm:w-auto"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#EAF2FF] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <CalendarDays className="relative h-5 w-5" />
              <span className="relative">Schedule Consultation</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href={MORTGAGE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 font-bold text-white backdrop-blur transition-colors hover:bg-white/15 sm:w-auto"
            >
              <FileSearch className="h-5 w-5" />
              Start Mortgage Review
            </motion.a>
          </motion.div>

          <p className="mt-6 text-xs text-white/50">
            30-minute call · No obligation · Licensed in California &amp; Oregon
          </p>
        </div>
      </motion.div>
    </section>
  );
}