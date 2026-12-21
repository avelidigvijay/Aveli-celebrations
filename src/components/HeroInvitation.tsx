"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { BrassDiya, GaneshaEmblem, GoldDivider, KolamCorner, MangoToranamBorder } from "./OrnamentalMotifs";

export default function HeroInvitation() {
  return (
    <section
      id="invitation"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-16 pb-28 sm:pt-24 sm:pb-32 px-4"
    >
      {/* Generated South Indian temple-inspired parchment backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-backdrop.jpg"
          alt=""
          className="w-full h-full object-cover object-top opacity-75"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/50 via-ivory/65 to-ivory" />
      </div>

      {/* Top Mango Leaf Toranam */}
      <div className="absolute top-0 inset-x-0 z-10">
        <MangoToranamBorder />
      </div>

      {/* Rotating faint lotus mandala accent behind card */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] opacity-[0.06] mandala-spin"
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-gold-antique">
          <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="45"
              rx="14"
              ry="32"
              stroke="currentColor"
              strokeWidth="1"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
        </svg>
      </div>

      {/* Central Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl w-full parchment-panel temple-border rounded-[2rem] px-6 py-12 sm:px-14 sm:py-16 text-center"
      >
        {/* Corner Kolam Motifs */}
        <KolamCorner className="absolute top-2 left-2 w-12 h-12 sm:w-16 sm:h-16" />
        <KolamCorner className="absolute top-2 right-2 w-12 h-12 sm:w-16 sm:h-16 rotate-90" />
        <KolamCorner className="absolute bottom-2 left-2 w-12 h-12 sm:w-16 sm:h-16 -rotate-90" />
        <KolamCorner className="absolute bottom-2 right-2 w-12 h-12 sm:w-16 sm:h-16 rotate-180" />

        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex justify-center mb-4"
        >
          <GaneshaEmblem className="w-16 h-16 sm:w-20 sm:h-20" />
        </motion.div>

        <p className="font-serif text-sm sm:text-base tracking-[0.26em] uppercase text-maroon font-semibold">
          {INVITATION_DATA.mantra}
        </p>

        <div className="mt-5 space-y-1 text-xs sm:text-sm text-ink-muted font-serif italic leading-relaxed">
          {INVITATION_DATA.blessingsLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <GoldDivider className="my-6" />

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.06em] text-maroon drop-shadow-sm">
          {INVITATION_DATA.brand}
        </h1>
        <p className="font-script text-5xl sm:text-6xl md:text-7xl -mt-3 gold-foil-text leading-tight">
          {INVITATION_DATA.title}
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-sandalwood/45 px-5 py-2 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-maroon-deep">
          <span>{INVITATION_DATA.dateDisplay}</span>
        </div>

        <p className="mt-6 max-w-lg mx-auto font-serif text-base sm:text-lg leading-relaxed text-ink">
          {INVITATION_DATA.welcomeMessage}
        </p>

        <div className="mt-8 flex items-center justify-center gap-8">
          <BrassDiya className="w-9 h-9" />
          <span className="font-serif text-xs tracking-[0.24em] uppercase text-gold-antique font-semibold">
            Padma Nilayam &bull; Warangal
          </span>
          <BrassDiya className="w-9 h-9" />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#countdown"
        aria-label="Scroll to countdown"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-8 inline-flex flex-col items-center gap-1 text-gold-antique/90 hover:text-maroon transition"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
          Scroll to Explore
        </span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
