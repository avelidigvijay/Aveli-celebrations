"use client";

import React from "react";
import { motion } from "framer-motion";
import { Baby, Flame, Heart, Home, Sparkles } from "lucide-react";
import { INVITATION_DATA, InvitationEvent } from "@/data/invitation";
import { GoldDivider } from "./OrnamentalMotifs";

const ICON_MAP: Record<InvitationEvent["icon"], React.ComponentType<{ className?: string }>> = {
  home: Home,
  flame: Flame,
  baby: Baby,
  sparkles: Sparkles,
  heart: Heart,
};

export default function EventsTimeline() {
  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-4 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-leaf">
            Divine Rituals &amp; Blessings
          </p>
          <h2 className="mt-2 font-script text-5xl sm:text-6xl text-maroon">
            Auspicious Events
          </h2>
          <p className="mt-2 inline-block rounded-full border border-gold/45 bg-cream px-5 py-1.5 font-serif text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-ink">
            {INVITATION_DATA.shortDate} &mdash; {INVITATION_DATA.dayOfWeek}
          </p>
          <GoldDivider className="my-7" />
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-10">
          {/* Central gold spine */}
          <div
            className="absolute left-6 md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2 bg-gradient-to-b from-transparent via-gold to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {INVITATION_DATA.auspiciousEvents.map((event, index) => {
              const Icon = ICON_MAP[event.icon];
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node marker */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-ivory shadow-gold">
                    <Icon className="h-5 w-5 text-maroon" />
                  </div>

                  {/* Card side */}
                  <div
                    className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                      isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                    }`}
                  >
                    <article className="group parchment-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-temple border-gold/40">
                      <span className="inline-block rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold tracking-[0.16em] uppercase text-ivory shadow-sm">
                        {event.time}
                      </span>
                      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-maroon leading-snug">
                        {event.title}
                      </h3>
                      {event.subtitle && (
                        <p className="mt-1 text-xs font-medium tracking-wide text-terracotta">
                          {event.subtitle}
                        </p>
                      )}
                      <div
                        className={`my-3 h-px w-16 bg-gold/60 ${
                          isLeft ? "md:ml-auto" : ""
                        }`}
                      />
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {event.description}
                      </p>
                    </article>
                  </div>

                  {/* Spacer side for desktop symmetry */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
