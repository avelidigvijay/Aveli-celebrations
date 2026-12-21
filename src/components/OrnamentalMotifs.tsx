"use client";

import React from "react";

export function GaneshaEmblem({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha Emblem"
    >
      {/* Subtle lotus halo */}
      <circle cx="60" cy="60" r="52" stroke="url(#goldStroke)" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <circle cx="60" cy="60" r="45" stroke="url(#goldStroke)" strokeWidth="1.2" opacity="0.4" />
      {/* Crown */}
      <path
        d="M46 32L60 14L74 32C70 30 50 30 46 32Z"
        stroke="url(#goldStroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(184,138,59,0.12)"
      />
      <circle cx="60" cy="19" r="2.2" fill="#9A7028" />
      {/* Ears */}
      <path
        d="M44 43C29 39 20 48 22 61C24 72 34 75 43 68"
        stroke="url(#goldStroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(184,138,59,0.08)"
      />
      <path
        d="M76 43C91 39 100 48 98 61C96 72 86 75 77 68"
        stroke="url(#goldStroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(184,138,59,0.08)"
      />
      {/* Head & Trunk */}
      <path
        d="M45 36C45 32 75 32 75 36C79 44 79 58 72 68C68 74 63 77 60 83C57 89 62 96 70 95C76 94 79 88 76 84"
        stroke="url(#goldStroke)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tilak */}
      <path d="M55 41H65" stroke="#8C3039" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M57 45H63" stroke="#8C3039" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="60" cy="49" r="1.8" fill="#8C3039" />
      {/* Eyes */}
      <path d="M47 52C49.5 50.5 52.5 50.5 54.5 52" stroke="#6B1D26" strokeWidth="2" strokeLinecap="round" />
      <path d="M65.5 52C67.5 50.5 70.5 50.5 73 52" stroke="#6B1D26" strokeWidth="2" strokeLinecap="round" />
      {/* Tusks */}
      <path d="M51 67L44 72" stroke="url(#goldStroke)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M69 67L74 70" stroke="url(#goldStroke)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Base lotus flourish */}
      <path d="M36 102C48 97 72 97 84 102" stroke="url(#goldStroke)" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <defs>
        <linearGradient id="goldStroke" x1="20" y1="14" x2="100" y2="102" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7E5617" />
          <stop offset="0.45" stopColor="#D9B45A" />
          <stop offset="1" stopColor="#8C3039" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldDivider({ className = "my-6" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
      <svg viewBox="0 0 64 20" className="w-14 h-5 text-gold shrink-0" fill="none">
        <path d="M32 2L38 10L32 18L26 10L32 2Z" fill="currentColor" fillOpacity="0.85" />
        <path d="M18 10C22 6 26 6 32 10C26 14 22 14 18 10Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M46 10C42 6 38 6 32 10C38 14 42 14 46 10Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="8" cy="10" r="2" fill="currentColor" fillOpacity="0.7" />
        <circle cx="56" cy="10" r="2" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
    </div>
  );
}

export function MangoToranamBorder({ className = "" }: { className?: string }) {
  const leaves = Array.from({ length: 14 });
  return (
    <div
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1120 56"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-10 sm:h-12 md:h-14"
        fill="none"
      >
        <path
          d="M0 10 Q140 22 280 10 T560 10 T840 10 T1120 10"
          stroke="#9A7028"
          strokeWidth="3"
          fill="none"
        />
        {leaves.map((_, idx) => {
          const x = 40 + idx * 80;
          const isMarigold = idx % 2 === 0;
          return (
            <g key={idx} transform={`translate(${x}, 10)`}>
              {/* Mango Leaf */}
              <path
                d="M0 0 C-14 14 -12 34 0 44 C12 34 14 14 0 0 Z"
                fill={idx % 3 === 0 ? "#2E5422" : "#3F6B2D"}
                stroke="#223E18"
                strokeWidth="0.8"
              />
              <path d="M0 2 L0 40" stroke="#75A155" strokeWidth="0.8" opacity="0.6" />
              {/* Marigold / Jasmine Accent */}
              <circle
                cx="40"
                cy="6"
                r="7"
                fill={isMarigold ? "#E58B1E" : "#D9A426"}
              />
              <circle
                cx="40"
                cy="6"
                r="4"
                fill={isMarigold ? "#F7C44B" : "#FFF3C4"}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function BrassDiya({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Glow */}
      <circle cx="32" cy="20" r="14" fill="url(#diyaGlow)" opacity="0.65" />
      {/* Flame */}
      <path
        d="M32 9C36 16 39 20 39 25C39 29 35.9 32 32 32C28.1 32 25 29 25 25C25 20 28 16 32 9Z"
        fill="#F4A825"
      />
      <path
        d="M32 16C34 20 35.5 22.5 35.5 25C35.5 27 34 28.5 32 28.5C30 28.5 28.5 27 28.5 25C28.5 22.5 30 20 32 16Z"
        fill="#FFF5C3"
      />
      {/* Lamp bowl */}
      <path
        d="M12 36H52C50 45 42 50 32 50C22 50 14 45 12 36Z"
        fill="url(#brassGrad)"
        stroke="#735016"
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="36" rx="20" ry="3.5" fill="#D9B45A" stroke="#735016" strokeWidth="1" />
      <rect x="24" y="50" width="16" height="4" rx="2" fill="#9A7028" />
      <path d="M18 56H46" stroke="#735016" strokeWidth="2.5" strokeLinecap="round" />
      <defs>
        <radialGradient id="diyaGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 20) rotate(90) scale(14)">
          <stop stopColor="#FFD86B" />
          <stop offset="1" stopColor="#FFD86B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassGrad" x1="12" y1="36" x2="52" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8F641D" />
          <stop offset="0.5" stopColor="#E6C77A" />
          <stop offset="1" stopColor="#8F641D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function KolamCorner({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M6 6H48C32 6 6 32 6 48V6Z" stroke="#B88A3B" strokeWidth="1.2" opacity="0.45" />
      <path d="M12 12C28 12 42 22 42 12" stroke="#B88A3B" strokeWidth="1" opacity="0.6" />
      <path d="M12 12C12 28 22 42 12 42" stroke="#B88A3B" strokeWidth="1" opacity="0.6" />
      <circle cx="16" cy="16" r="2.5" fill="#B88A3B" opacity="0.7" />
      <circle cx="28" cy="16" r="1.5" fill="#8C3039" opacity="0.5" />
      <circle cx="16" cy="28" r="1.5" fill="#8C3039" opacity="0.5" />
      <path d="M6 6L24 24" stroke="#B88A3B" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.5" />
    </svg>
  );
}
