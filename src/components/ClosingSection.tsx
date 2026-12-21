"use client";

import React from "react";
import { motion } from "framer-motion";
import { INVITATION_DATA } from "@/data/invitation";
import { BrassDiya, GaneshaEmblem, GoldDivider, KolamCorner, MangoToranamBorder } from "./OrnamentalMotifs";

export default function ClosingSection() {
  return (
    <footer className="relative pt-16 pb-28 sm:pt-24 sm:pb-32 px-4 overflow-hidden bg-gradient-to-b from-ivory via-cream to-sandalwood/75">
      <div className="absolute top-0 inset-x-0">
        <MangoToranamBorder />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative max-w-2xl mx-auto parchment-panel temple-border rounded-[2rem] px-6 py-12 sm:px-14 sm:py-16 text-center"
      >
        <KolamCorner className="absolute top-2 left-2 w-12 h-12 sm:w-14 sm:h-14" />
        <KolamCorner className="absolute top-2 right-2 w-12 h-12 sm:w-14 sm:h-14 rotate-90" />
        <KolamCorner className="absolute bottom-2 left-2 w-12 h-12 sm:w-14 sm:h-14 -rotate-90" />
        <KolamCorner className="absolute bottom-2 right-2 w-12 h-12 sm:w-14 sm:h-14 rotate-180" />

        <div className="flex justify-center mb-4">
          <GaneshaEmblem className="w-14 h-14" />
        </div>

        <p className="font-serif text-base sm:text-lg leading-relaxed text-ink max-w-lg mx-auto">
          {INVITATION_DATA.closingMessage}
        </p>

        <GoldDivider className="my-7" />

        <p className="text-xs font-semibold tracking-[0.28em] uppercase text-gold-antique">
          {INVITATION_DATA.invitedBy.label}
        </p>
        <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-maroon leading-snug">
          {INVITATION_DATA.invitedBy.names}
        </h2>
        <div className="mt-2 space-y-1 text-xs sm:text-sm text-ink-muted font-medium">
          {INVITATION_DATA.invitedBy.roles.map((role, i) => (
            <p key={i}>{role}</p>
          ))}
        </div>

        <p className="mt-8 font-script text-3xl sm:text-4xl gold-foil-text">
          {INVITATION_DATA.closingGreeting}
        </p>

        <div className="mt-6 flex items-center justify-center gap-8">
          <BrassDiya className="w-8 h-8" />
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-muted">
            {INVITATION_DATA.shortDate}
          </span>
          <BrassDiya className="w-8 h-8" />
        </div>
      </motion.div>
    </footer>
  );
}
