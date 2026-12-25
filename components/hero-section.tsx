"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  User,
  FileText,
  CheckCircle,
  CircleUserRound,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { brand } from "@/lib/brand";

type HeroLink = { text: string; href: string };

// Optional props are accepted for legacy pages that still pass them; the
// homepage hero content is driven by lib/brand.ts.
export interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  cta?: HeroLink;
  secondaryCta?: HeroLink;
}

export function HeroSection(_props: HeroSectionProps = {}) {
  const steps = [
    { icon: User, text: "Tell Us About Yourself", href: "/about/contact" },
    { icon: FileText, text: "Get a Quick Quote", href: "/about/contact" },
    { icon: CheckCircle, text: "Apply Today", href: "/about/contact" },
  ];
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050B18] text-white py-10 md:py-22">
      {/* Background image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/img/hero.png"
          alt="Hero background"
          fill
          className="object-cover opacity-25"
          priority
        />
        {/* Dark overlay keeps the light text readable over the photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050B18]/80 via-[#0A1A3A]/60 to-[#050B18]/90" />
      </div>

      {/* Floating blobs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-[#0042AE]/30 rounded-full blur-3xl z-10"
        animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#0042AE]/30 rounded-full blur-3xl z-10"
        animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ================= LEFT SIDE ================= */}
          <div className="text-center lg:text-left">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{
                textShadow:
                  "0 10px 30px rgba(0,0,0,0.25), 0 0 20px rgba(255,255,255,0.15)",
                transform: "perspective(600px) rotateX(2deg)",
              }}
            >
              <span className="bg-clip-text w-full text-transparent bg-gradient-to-r from-white via-blue-50 to-white">
                {brand.name}
              </span>
            </motion.h1>

            <motion.p
              className="text-2xl sm:text-3xl my-4 md:text-4xl font-light mt-2 text-white/80 tracking-[0.3em] uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {brand.title}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-3">
                {brand.brand} | {brand.companyShort}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white mb-4">
                Personal Mortgage Guidance Built Around Your Goals Today
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-white/90 mb-4">
                {brand.brand} helps buyers, homeowners, and investors find clear
                mortgage options with personal support from {brand.name}.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-white/90">
                From your first question to final approval, Raven makes the loan
                process easier to understand. Whether you are buying,
                refinancing, using down payment assistance, or exploring
                investor loan options, you get honest guidance, responsive
                communication, and a clear path toward the right mortgage for
                your needs in California.
              </p>
            </motion.div>

            {/* NMLS + Address card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex flex-col items-start gap-4 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <p className="flex flex-row gap-2">
                  <CircleUserRound
                    size={26}
                    className="text-white shrink-0 drop-shadow-lg"
                    strokeWidth={1.5}
                  />
                  <span className="text-lg font-medium text-white/95 text-left">
                    NMLS ID# {brand.nmls}
                  </span>
                </p>
                <p className="flex flex-row gap-2 text-left">
                  <FileText
                    size={26}
                    className="text-white shrink-0 drop-shadow-lg"
                    strokeWidth={1.5}
                  />
                  {brand.address.full}
                </p>
              </div>
            </motion.div>

            {/* Three Steps – stacked on the left */}
            <motion.div
              className="mt-10 flex flex-col gap-4 max-w-md mx-auto lg:mx-0"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Link
                    href={step.href}
                    className="flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  >
                    <step.icon
                      size={36}
                      className="text-white shrink-0 drop-shadow-lg"
                      strokeWidth={1.5}
                    />
                    <span className="text-lg font-medium text-white/95 text-left">
                      {step.text}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* 3D Interactive CTA Button */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setRotate({ x: y * 10, y: x * 10 });
              }}
              onMouseLeave={() => setRotate({ x: 0, y: 0 })}
              style={{ perspective: "800px" }}
            >
              <Link
                href="/about/contact"
                className="group inline-flex items-center gap-3 px-10 py-4 text-lg font-semibold text-[#0042AE] bg-white rounded-full shadow-2xl hover:shadow-white/30 transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(10px)`,
                  boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)",
                }}
              >
                Get Started
                <ArrowRight
                  size={24}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>

          {/* ================= RIGHT SIDE (HEADING + IMAGE) ================= */}
          <motion.div
            className="relative flex flex-col items-center lg:items-end gap-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            {/* Heading above image */}
            <motion.h2
              className="w-full max-w-md text-center text-4xl sm:text-5xl font-extrabold tracking-tight"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
              style={{
                textShadow:
                  "0 10px 30px rgba(0,0,0,0.25), 0 0 20px rgba(255,255,255,0.15)",
              }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-50 to-white">
                Your Loan Geek
              </span>
            </motion.h2>

            {/* Image wrapper */}
            <div className="relative w-full max-w-md">
              {/* glow behind image */}
              <div className="absolute inset-0 m-auto w-3/4 h-3/4 bg-[#0042AE]/40 rounded-full blur-3xl" />

              <motion.div
                className="relative w-full aspect-[4/5] p-3 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl"
                animate={{ y: [-12, 12, -12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transform: "perspective(1000px) rotateY(-6deg)" }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    src={brand.assets.profile}
                    alt={`${brand.name}, ${brand.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}