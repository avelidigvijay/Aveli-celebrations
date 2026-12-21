"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Home, Image as ImageIcon, MailCheck, MapPin, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "invitation", label: "Invite", icon: Home },
  { id: "events", label: "Events", icon: Calendar },
  { id: "cultural", label: "Cultural", icon: Sparkles },
  { id: "venue", label: "Venue", icon: MapPin },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "rsvp", label: "RSVP", icon: MailCheck },
];

export default function FloatingNav() {
  const [active, setActive] = useState("invitation");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Invitation sections"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
    >
      <div className="flex items-center gap-1 rounded-full border border-gold/50 bg-ivory/90 px-2 py-1.5 shadow-temple backdrop-blur-md">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-gold ${
                isActive
                  ? "bg-maroon text-ivory shadow-sm"
                  : "text-ink-muted hover:bg-sandalwood/60 hover:text-maroon"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
