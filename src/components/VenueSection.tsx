"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { GoldDivider } from "./OrnamentalMotifs";

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="relative py-20 sm:py-28 px-4 overflow-hidden bg-gradient-to-b from-ivory via-cream/60 to-ivory"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
            Where We Gather
          </p>
          <h2 className="mt-2 font-script text-5xl sm:text-6xl text-maroon">
            {INVITATION_DATA.venue.heading}
          </h2>
          <GoldDivider className="my-6" />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Architectural Watercolor Illustration & Address */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="parchment-panel temple-border rounded-3xl overflow-hidden"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sandalwood/40">
              <img
                src="/images/venue-padma-nilayam.jpg"
                alt="Traditional South Indian Residence — Padma Nilayam Illustration"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-sandalwood/50 text-maroon">
                <MapPin className="h-6 w-6" />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
                {INVITATION_DATA.venue.residenceTitle}
              </h3>

              <address className="mt-3 not-italic text-base text-ink-muted leading-relaxed">
                {INVITATION_DATA.venue.addressLines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </address>

              <a
                href={INVITATION_DATA.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3 text-sm font-semibold tracking-[0.14em] uppercase text-ivory shadow-temple transition hover:bg-maroon-light hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="parchment-panel rounded-3xl overflow-hidden border border-gold/45 shadow-temple"
          >
            <div className="relative aspect-[4/3] lg:aspect-square w-full bg-cream">
              <iframe
                title="Padma Nilayam Location Map — Devunoor Village, Warangal District"
                src={INVITATION_DATA.venue.embedUrl}
                className="w-full h-full border-0 bg-cream"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="px-5 py-3.5 bg-cream/90 border-t border-gold/30 flex items-center justify-between text-xs text-ink-muted">
              <span>Devunoor Village, Dharmasagar Mandal, Warangal</span>
              <a
                href={INVITATION_DATA.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-maroon hover:underline whitespace-nowrap ml-3"
              >
                Open Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
