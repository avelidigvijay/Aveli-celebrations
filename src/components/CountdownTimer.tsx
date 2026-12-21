"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { INVITATION_DATA } from "@/data/invitation";
import { GoldDivider } from "./OrnamentalMotifs";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(INVITATION_DATA.countdownTargetISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Minutes", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Seconds", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <section
      id="countdown"
      className="relative py-16 sm:py-20 px-4 bg-gradient-to-b from-ivory via-cream/70 to-ivory"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-xs font-semibold tracking-[0.28em] uppercase text-gold-antique">
          Counting Down To The Auspicious Moment
        </p>
        <h2 className="mt-2 font-script text-4xl sm:text-5xl text-maroon">
          Save the Date
        </h2>
        <p className="mt-1 font-serif text-lg sm:text-xl text-ink-muted">
          {INVITATION_DATA.dateDisplay} &bull; Beginning at 3:45 A.M. IST
        </p>

        <GoldDivider className="my-6" />

        {timeLeft?.isPast ? (
          <div className="parchment-panel rounded-2xl px-6 py-8 max-w-xl mx-auto">
            <p className="font-serif text-2xl sm:text-3xl text-maroon font-semibold">
              The Celebrations Have Begun!
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              We look forward to welcoming you with love and warmth at Padma Nilayam.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative overflow-hidden rounded-2xl border border-gold/55 bg-gradient-to-b from-ivory to-sandalwood/65 p-5 sm:p-6 shadow-gold"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-deep via-gold-light to-gold-deep" />
                <motion.span
                  key={unit.value}
                  initial={{ y: -6, opacity: 0.5 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="block font-serif text-4xl sm:text-5xl font-bold gold-foil-text tabular-nums"
                >
                  {unit.value}
                </motion.span>
                <span className="mt-2 block text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-maroon/80">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
