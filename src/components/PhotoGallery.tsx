"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GalleryItem, INVITATION_DATA } from "@/data/invitation";
import { GoldDivider } from "./OrnamentalMotifs";

const ALL_CATEGORIES: Array<GalleryItem["category"]> = [
  "Family",
  "House",
  "Children",
  "Celebrations",
];

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  ...ALL_CATEGORIES.filter((category) =>
    INVITATION_DATA.galleryItems.some((item) => item.category === category)
  ),
];

export default function PhotoGallery() {
  const [filter, setFilter] = useState<"All" | GalleryItem["category"]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items =
    filter === "All"
      ? INVITATION_DATA.galleryItems
      : INVITATION_DATA.galleryItems.filter((item) => item.category === filter);

  const currentItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex, items.length]);

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-4 bg-gradient-to-b from-ivory via-cream/55 to-ivory"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-gold-antique">
            Cherished Memories
          </p>
          <h2 className="mt-2 font-script text-5xl sm:text-6xl text-maroon">
            Photo Gallery
          </h2>
          <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
            Preview placeholders are shown until actual family, house, and children photographs are uploaded.
          </p>
          <GoldDivider className="my-6" />

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition focus:outline-none focus:ring-2 focus:ring-gold ${
                    active
                      ? "bg-maroon text-ivory shadow-sm"
                      : "border border-gold/45 bg-ivory text-ink-muted hover:bg-sandalwood/50 hover:text-maroon"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative text-left rounded-3xl overflow-hidden parchment-panel border border-gold/45 shadow-card focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sandalwood/40">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/75 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/85 text-maroon opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-5 text-ivory">
                    <span className="inline-block rounded-full border border-gold-light/60 bg-maroon/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase">
                      {item.category}
                      {item.isPlaceholder ? " • Placeholder" : ""}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-sandalwood/90 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal with Mobile Swipe */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta > 50) goPrev();
              if (delta < -50) goNext();
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/50 bg-black/50 text-ivory hover:bg-maroon transition"
            >
              <X className="h-5 w-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/50 bg-black/50 text-ivory hover:bg-maroon transition"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/50 bg-black/50 text-ivory hover:bg-maroon transition"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl w-full text-center"
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="max-h-[75vh] w-auto mx-auto rounded-2xl border border-gold/40 shadow-2xl object-contain"
              />
              <h3 className="mt-4 font-serif text-2xl text-gold-light font-semibold">
                {currentItem.title}
              </h3>
              <p className="mt-1 text-sm text-sandalwood/90 max-w-xl mx-auto">
                {currentItem.caption}
              </p>
              <p className="mt-2 text-xs text-ivory/60">
                {lightboxIndex + 1} / {items.length} &bull; Swipe or use arrow keys
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
