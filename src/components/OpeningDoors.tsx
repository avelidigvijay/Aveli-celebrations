"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { BrassDiya, GaneshaEmblem, MangoToranamBorder } from "./OrnamentalMotifs";

interface OpeningDoorsProps {
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

export default function OpeningDoors({
  onOpenStart,
  onOpenComplete,
}: OpeningDoorsProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "done">("closed");

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    onOpenStart();
    // Complete transition right after the doors swing wide and golden light blooms
    setTimeout(() => {
      setPhase("done");
      onOpenComplete();
    }, 1900);
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="opening-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#2D180E]"
          role="dialog"
          aria-modal="true"
          aria-label="Open Aveli's Digital Invitation"
        >
          {/* Warm temple glow pouring from behind the doors */}
          <motion.div
            animate={
              phase === "opening"
                ? { opacity: [0.3, 1, 1], scale: [0.7, 1.35, 1.8] }
                : { opacity: 0.25, scale: 0.9 }
            }
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,#FFF6D1_0%,#F4C96B_28%,#B87A2A_55%,#3A1B10_100%)]"
          />

          {/* Top Mango Leaf Toranam */}
          <div className="absolute top-0 inset-x-0 z-30">
            <MangoToranamBorder />
          </div>

          {/* 3D Perspective Double Wooden Doors */}
          <div className="perspective-door relative w-full h-full flex items-center justify-center">
            {/* Left Door Leaf */}
            <motion.div
              animate={
                phase === "opening"
                  ? { rotateY: -102, x: "-10%" }
                  : { rotateY: 0, x: "0%" }
              }
              transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="relative w-1/2 h-full overflow-hidden door-leaf-shadow border-r-2 border-gold-deep/80 bg-[#3B2112]"
            >
              {/* Split carved teakwood texture using door-full.jpg */}
              <img
                src="/images/teak-door.jpg"
                alt=""
                className="absolute inset-0 w-[200%] max-w-none h-full object-cover object-left pointer-events-none select-none"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {/* Rich carved wood fallback / depth overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#261208]/65 via-[#4A2814]/25 to-[#1F0E06]/55" />
              {/* Ornamental gold inner frame on left leaf */}
              <div className="absolute inset-y-12 left-4 right-3 sm:left-8 sm:right-5 border border-gold-light/40 rounded-sm pointer-events-none" />
              <div className="absolute inset-y-16 left-6 right-5 sm:left-12 sm:right-7 border border-gold/25 rounded-sm pointer-events-none" />
              {/* Brass door pull / ring on right edge of left door */}
              <div className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-1 opacity-90">
                <div className="w-6 h-6 rounded-full border-4 border-[#DFB960] bg-[#7A5416] shadow-lg" />
                <div className="w-10 h-10 rounded-full border-[5px] border-[#DFB960] shadow-[0_6px_14px_rgba(0,0,0,0.65)]" />
              </div>
            </motion.div>

            {/* Right Door Leaf */}
            <motion.div
              animate={
                phase === "opening"
                  ? { rotateY: 102, x: "10%" }
                  : { rotateY: 0, x: "0%" }
              }
              transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "right center" }}
              className="relative w-1/2 h-full overflow-hidden door-leaf-shadow border-l-2 border-gold-deep/80 bg-[#3B2112]"
            >
              <img
                src="/images/teak-door.jpg"
                alt=""
                className="absolute inset-0 -left-full w-[200%] max-w-none h-full object-cover object-right pointer-events-none select-none"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#261208]/65 via-[#4A2814]/25 to-[#1F0E06]/55" />
              <div className="absolute inset-y-12 right-4 left-3 sm:right-8 sm:left-5 border border-gold-light/40 rounded-sm pointer-events-none" />
              <div className="absolute inset-y-16 right-6 left-5 sm:right-12 sm:left-7 border border-gold/25 rounded-sm pointer-events-none" />
              {/* Brass door pull / ring on left edge of right door */}
              <div className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-1 opacity-90">
                <div className="w-6 h-6 rounded-full border-4 border-[#DFB960] bg-[#7A5416] shadow-lg" />
                <div className="w-10 h-10 rounded-full border-[5px] border-[#DFB960] shadow-[0_6px_14px_rgba(0,0,0,0.65)]" />
              </div>
            </motion.div>
          </div>

          {/* Center Invitation Medallion & TAP TO OPEN CTA */}
          <motion.div
            animate={
              phase === "opening"
                ? { opacity: 0, scale: 1.15, filter: "blur(6px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.65, ease: "easeInOut" }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            <div className="pointer-events-auto max-w-md w-full rounded-3xl border border-gold-light/60 bg-[#2B140C]/80 px-6 py-8 sm:px-10 sm:py-10 shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-md">
              <div className="flex justify-center mb-3">
                <GaneshaEmblem className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_0_12px_rgba(230,199,122,0.5)]" />
              </div>

              <p className="font-serif text-sm sm:text-base tracking-[0.22em] text-gold-light uppercase">
                {INVITATION_DATA.mantra}
              </p>

              <div className="my-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-light to-transparent" />

              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-[0.08em] text-[#F9E7B6] drop-shadow">
                {INVITATION_DATA.brand}
              </h1>
              <p className="font-script text-4xl sm:text-5xl -mt-1 text-gold-light">
                {INVITATION_DATA.title}
              </p>

              <p className="mt-3 text-xs sm:text-sm tracking-[0.18em] uppercase text-sandalwood/90">
                {INVITATION_DATA.shortDate} &bull; Padma Nilayam
              </p>

              {/* Glowing Tap To Open Button */}
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group relative mt-8 inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#F5DA90] bg-gradient-to-r from-[#8C5F18] via-[#C89B42] to-[#8C5F18] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-[#FFFDF7] shadow-[0_0_30px_rgba(230,199,122,0.55)] transition hover:shadow-[0_0_45px_rgba(245,218,144,0.85)] focus:outline-none focus:ring-2 focus:ring-gold-light"
              >
                <Sparkles className="h-4 w-4 text-[#FFF7D6] transition group-hover:rotate-12" />
                <span>Tap to Open</span>
              </motion.button>
            </div>

            {/* Bottom flanking brass lamps */}
            <div className="mt-8 flex items-center gap-16 opacity-90">
              <BrassDiya className="w-10 h-10" />
              <BrassDiya className="w-10 h-10" />
            </div>
          </motion.div>

          {/* Golden burst petals when opening */}
          {phase === "opening" && (
            <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const dist = 160 + (i % 3) * 90;
                return (
                  <motion.div
                    key={i}
                    initial={{ x: "50vw", y: "50vh", scale: 0.2, opacity: 1 }}
                    animate={{
                      x: `calc(50vw + ${Math.cos(angle) * dist}px)`,
                      y: `calc(50vh + ${Math.sin(angle) * dist}px)`,
                      scale: [0.4, 1.4, 0.8],
                      opacity: [1, 0.9, 0],
                      rotate: i * 45,
                    }}
                    transition={{ duration: 1.35, ease: "easeOut" }}
                    className="absolute w-3.5 h-5 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FFE082] to-[#E58B1E] shadow-[0_0_12px_rgba(255,216,107,0.8)]"
                  />
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
