"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import GalleryCards from "./GalleryCards";
import { brand } from "@/lib/brand";

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      value: "10+",
      label: "years of real estate investing experience",
    },
    {
      value: "30",
      label: "doors in my personal investment portfolio",
    },
    {
      value: brand.nmls,
      label: `NMLS ID — ${brand.title}, ${brand.companyShort}`,
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-[#002779] via-[#0042AE] to-[#006BEC] text-white py-16 md:py-24"
      ref={ref}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base md:text-lg font-light uppercase tracking-widest mt-2 text-white/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-white py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0042AE] mb-8"
        >
          Helping You Finance Like an Investor — Because I Am One.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6 text-base sm:text-lg leading-relaxed text-gray-700"
        >
          <p>
            With over a decade of real estate investing experience and a
            personal portfolio of 30 doors, I bring more than just mortgage
            solutions to the table — I bring strategy.
          </p>
          <p>
            Whether you&apos;re buying your first home or building your
            investment empire, I help you think like an investor and structure
            your loan like a pro.
          </p>
          <p className="font-semibold text-[#0042AE]">
            Let&apos;s turn your financing into a wealth-building tool.
          </p>
          <div className="border-l-4 border-[#0042AE] pl-4">
            <p className="font-bold text-[#002779]">
              Mortgage Specialist at {brand.companyShort}
            </p>
            <p className="text-gray-600">{brand.location}.</p>
          </div>
        </motion.div>
        <GalleryCards  />
      </div>
    </section>
  );
}

export default function CombinedSection() {
  return (
    <>
      <StatsSection />
      <AboutSection />
    </>
  );
}