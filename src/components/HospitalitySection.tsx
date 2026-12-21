"use client";

import React from "react";
import { motion } from "framer-motion";
import { Utensils } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { BrassDiya, GoldDivider } from "./OrnamentalMotifs";

export default function HospitalitySection() {
  return (
    <section
      id="hospitality"
      className="relative py-16 sm:py-24 px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto parchment-panel temple-border rounded-[2rem] overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          {/* Traditional Banana-Leaf Feast Illustration */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
            <img
              src="/images/feast-illustration.jpg"
              alt="Traditional South Indian Banana Leaf Feast Illustration"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Copy */}
          <div className="p-8 sm:p-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-sandalwood/50 text-leaf-deep">
              <Utensils className="h-5 w-5" />
            </div>

            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-leaf">
              Food &amp; Hospitality
            </p>
            <h2 className="mt-2 font-script text-4xl sm:text-5xl text-maroon">
              {INVITATION_DATA.hospitality.heading}
            </h2>

            <GoldDivider className="my-4" />

            <p className="inline-block rounded-full border border-gold/50 bg-maroon px-5 py-1.5 text-sm font-semibold tracking-[0.14em] uppercase text-ivory">
              {INVITATION_DATA.hospitality.timing}
            </p>

            <p className="mt-5 font-serif text-base sm:text-lg text-ink-muted leading-relaxed">
              {INVITATION_DATA.hospitality.description}
            </p>

            <div className="mt-6 flex justify-center">
              <BrassDiya className="w-8 h-8" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
