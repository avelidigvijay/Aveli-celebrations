"use client";

import React from "react";
import { motion } from "framer-motion";
import { Disc3, Mic, Music, Smile, Sparkles, Star } from "lucide-react";
import { CulturalProgram, INVITATION_DATA } from "@/data/invitation";
import { GoldDivider, MangoToranamBorder } from "./OrnamentalMotifs";

const PROGRAM_ICONS: Record<CulturalProgram["icon"], React.ComponentType<{ className?: string }>> = {
  mic: Mic,
  sparkles: Sparkles,
  music: Music,
  smile: Smile,
  disc: Disc3,
  star: Star,
};

export default function CulturalSection() {
  return (
    <section
      id="cultural"
      className="relative py-20 sm:py-28 px-4 overflow-hidden bg-maroon-velvet text-ivory"
    >
      {/* Generated stage drapery backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/stage-backdrop.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-35"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/75 via-maroon-deep/60 to-maroon-deep/85" />
      </div>

      {/* Soft animated stage spotlights */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-72 h-96 bg-gradient-to-b from-gold-light/25 to-transparent blur-3xl rotate-12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-72 h-96 bg-gradient-to-b from-gold-light/25 to-transparent blur-3xl -rotate-12"
        aria-hidden="true"
      />

      {/* Top toranam */}
      <div className="absolute top-0 inset-x-0 z-10">
        <MangoToranamBorder />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gold-light">
            Joyful Evening Festivities
          </p>
          <h2 className="mt-2 font-script text-5xl sm:text-6xl text-[#FDE9B2]">
            {INVITATION_DATA.birthday.heading}
          </h2>
          <p className="mt-1 font-serif text-xl sm:text-2xl italic text-sandalwood">
            {INVITATION_DATA.birthday.subtitle}
          </p>

          <GoldDivider className="my-6" />

          <div className="flex flex-col items-center gap-3">
            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 rounded-2xl border border-gold-light/50 bg-[#2C0B10]/70 px-6 py-3 backdrop-blur-sm shadow-gold">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase text-gold-light">
                {INVITATION_DATA.birthday.partyHeading}
              </span>
              <span className="hidden sm:inline text-gold/60">&bull;</span>
              <span className="text-sm sm:text-base font-medium tracking-wider text-ivory/95">
                {INVITATION_DATA.birthday.partyStartTime}
              </span>
            </div>

            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 rounded-2xl border border-gold-light/50 bg-[#2C0B10]/70 px-6 py-3 backdrop-blur-sm shadow-gold">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase text-gold-light">
                {INVITATION_DATA.birthday.programHeading}
              </span>
              <span className="hidden sm:inline text-gold/60">&bull;</span>
              <span className="text-sm sm:text-base font-medium tracking-wider text-ivory/95">
                {INVITATION_DATA.birthday.startTime}
              </span>
            </div>
          </div>

          <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-sandalwood/90 leading-relaxed">
            {INVITATION_DATA.birthday.intro}
          </p>
        </motion.div>

        {/* Cultural Programs Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {INVITATION_DATA.culturalPrograms.map((program, idx) => {
            const Icon = PROGRAM_ICONS[program.icon];
            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group relative rounded-2xl border border-gold-light/40 bg-[#3B1016]/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold-light hover:shadow-[0_14px_35px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-light/50 bg-gold/15 text-gold-light transition group-hover:bg-gold/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#FBE5A6] leading-tight">
                    {program.category}
                  </h3>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-gold-light/50 via-gold/20 to-transparent mb-4" />

                <ul className="space-y-2 text-sm text-ivory/90 leading-relaxed">
                  {program.performers.map((performer, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-light shrink-0" />
                      <span>{performer}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
