"use client";

import React, { useRef, useState } from "react";
import AmbientEffects from "./AmbientEffects";
import AudioController, { type AudioControllerHandle } from "./AudioController";
import ClosingSection from "./ClosingSection";
import CountdownTimer from "./CountdownTimer";
import CulturalSection from "./CulturalSection";
import EventsTimeline from "./EventsTimeline";
import FloatingNav from "./FloatingNav";
import HeroInvitation from "./HeroInvitation";
import HospitalitySection from "./HospitalitySection";
import OpeningDoors from "./OpeningDoors";
import PhotoGallery from "./PhotoGallery";
import RsvpSection from "./RsvpSection";
import VenueSection from "./VenueSection";

export default function InvitationApp() {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const audioControllerRef = useRef<AudioControllerHandle | null>(null);

  const handleOpenStart = () => {
    setHasInteracted(true);
    // Call play() synchronously inside the tap gesture for mobile Safari/Chrome autoplay support
    audioControllerRef.current?.play();
  };

  return (
    <div className="relative min-h-screen bg-ivory text-ink">
      {/* Cinematic wooden doors opening overlay */}
      <OpeningDoors
        onOpenStart={handleOpenStart}
        onOpenComplete={() => setIsOpened(true)}
      />

      {/* Gentle floating flower petals & golden sparkles */}
      {isOpened && <AmbientEffects density="subtle" />}

      {/* Audio toggle — starts only after the visitor taps to open */}
      <AudioController ref={audioControllerRef} autoStartSignal={hasInteracted} />

      {/* Main Invitation Content */}
      <main className={isOpened ? "opacity-100 transition-opacity duration-700" : "opacity-0"}>
        <HeroInvitation />
        <CountdownTimer />
        <EventsTimeline />
        <CulturalSection />
        <VenueSection />
        <HospitalitySection />
        <PhotoGallery />
        <RsvpSection />
        <ClosingSection />
      </main>

      {/* Smooth floating navigation */}
      {isOpened && <FloatingNav />}
    </div>
  );
}
