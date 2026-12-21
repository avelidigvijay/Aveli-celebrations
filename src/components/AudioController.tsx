"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioControllerProps {
  /** Only turns true after the visitor interacts with the opening door */
  autoStartSignal: boolean;
}

/**
 * Plays background audio only after user interaction.
 * If NEXT_PUBLIC_BACKGROUND_AUDIO_URL is configured, plays that MP3.
 * Otherwise synthesizes a gentle, serene tanpura-like drone via Web Audio API.
 */
export default function AudioController({ autoStartSignal }: AudioControllerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const webAudioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    oscillators: OscillatorNode[];
  } | null>(null);

  const customAudioUrl = process.env.NEXT_PUBLIC_BACKGROUND_AUDIO_URL;

  const stopDrone = () => {
    if (webAudioRef.current) {
      try {
        webAudioRef.current.gain.gain.setTargetAtTime(0, webAudioRef.current.ctx.currentTime, 0.25);
        const { ctx, oscillators } = webAudioRef.current;
        setTimeout(() => {
          oscillators.forEach((osc) => {
            try {
              osc.stop();
            } catch {
              // Ignore already stopped oscillators
            }
          });
          ctx.close().catch(() => {});
        }, 450);
      } catch {
        // Ignore audio context cleanup issues
      }
      webAudioRef.current = null;
    }
  };

  const startDrone = async () => {
    if (typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(480, ctx.currentTime);

    masterGain.connect(lowpass);
    lowpass.connect(ctx.destination);

    // Warm Sa-Pa-Sa meditative tanpura chord (C3, G3, C4)
    const freqs = [130.81, 196.0, 261.63];
    const oscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime(idx === 1 ? 2 : -1.5, ctx.currentTime);
      osc.connect(masterGain);
      osc.start();
      return osc;
    });

    webAudioRef.current = { ctx, gain: masterGain, oscillators };
  };

  const startAudio = async () => {
    try {
      if (customAudioUrl && audioRef.current) {
        audioRef.current.volume = 0.4;
        await audioRef.current.play();
      } else {
        await startDrone();
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const stopAudio = () => {
    if (customAudioUrl && audioRef.current) {
      audioRef.current.pause();
    } else {
      stopDrone();
    }
    setIsPlaying(false);
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    if (autoStartSignal && !isPlaying) {
      startAudio();
    }
    return () => {
      stopDrone();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  return (
    <>
      {customAudioUrl && (
        <audio ref={audioRef} src={customAudioUrl} loop preload="none" />
      )}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        title={isPlaying ? "Mute music" : "Play music"}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-gold/60 bg-ivory/90 px-3.5 py-2 text-xs font-medium text-maroon shadow-gold backdrop-blur-md transition hover:bg-cream hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 text-gold-antique" />
            <span className="hidden sm:inline tracking-wide">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4 text-maroon/70" />
            <span className="hidden sm:inline tracking-wide">Muted</span>
          </>
        )}
      </button>
    </>
  );
}
