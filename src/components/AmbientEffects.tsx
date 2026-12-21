"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface AmbientEffectsProps {
  burst?: boolean;
  density?: "subtle" | "celebration";
}

export default function AmbientEffects({
  burst = false,
  density = "subtle",
}: AmbientEffectsProps) {
  const petals = useMemo(() => {
    const count = density === "celebration" ? 18 : 11;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 9.3 + (i % 3) * 4) % 98}%`,
      size: 10 + (i % 4) * 4,
      delay: (i * 0.7) % 8,
      duration: 11 + (i % 5) * 2.5,
      drift: (i % 2 === 0 ? 1 : -1) * (25 + (i % 3) * 18),
      rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90),
      color:
        i % 3 === 0
          ? "from-[#F29C2E] to-[#D96B16]" // Marigold orange
          : i % 3 === 1
          ? "from-[#F8CE57] to-[#E5A022]" // Marigold gold
          : "from-[#B5434E] to-[#7B1E28]", // Rose maroon
    }));
  }, [density]);

  const sparkles = useMemo(() => {
    const count = density === "celebration" ? 20 : 12;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 11.7 + 3) % 96}%`,
      top: `${(i * 17.3 + 5) % 92}%`,
      size: 3 + (i % 3) * 2,
      delay: (i * 0.45) % 5,
      duration: 3.5 + (i % 4) * 0.8,
    }));
  }, [density]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-20"
      aria-hidden="true"
    >
      {/* Floating flower petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          initial={{
            y: "-8vh",
            x: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "108vh",
            x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.7],
            opacity: [0, 0.75, 0.65, 0],
            rotate: petal.rotate,
          }}
          transition={{
            duration: burst ? petal.duration * 0.55 : petal.duration,
            repeat: Infinity,
            delay: burst ? petal.delay * 0.15 : petal.delay,
            ease: "linear",
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
          }}
          className={`absolute top-0 rounded-tl-full rounded-br-full rounded-tr-sm rounded-bl-sm bg-gradient-to-br ${petal.color} shadow-sm opacity-75`}
        />
      ))}

      {/* Subtle golden particles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={`sparkle-${sparkle.id}`}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
          }}
          animate={{
            opacity: [0.1, 0.85, 0.1],
            scale: [0.7, 1.35, 0.7],
            y: [0, -14, 0],
          }}
          transition={{
            duration: sparkle.duration,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-[#F5D67F] shadow-[0_0_10px_2px_rgba(245,214,127,0.75)]"
        />
      ))}
    </div>
  );
}
