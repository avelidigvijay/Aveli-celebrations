"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export interface AudioControllerHandle {
  play: () => void;
}

interface AudioControllerProps {
  /** Only turns true after the visitor interacts with the opening door */
  autoStartSignal: boolean;
}

const DEFAULT_AUDIO_URL = "/audio/background-music.m4a";

/**
 * Plays background audio only after user interaction.
 * Defaults to the bundled song at /audio/background-music.m4a and can be
 * overridden with NEXT_PUBLIC_BACKGROUND_AUDIO_URL.
 */
const AudioController = forwardRef<AudioControllerHandle, AudioControllerProps>(
  function AudioController({ autoStartSignal }, ref) {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasAutoStartedRef = useRef(false);

    const audioUrl = process.env.NEXT_PUBLIC_BACKGROUND_AUDIO_URL || DEFAULT_AUDIO_URL;

    const startAudio = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused) {
        setIsPlaying(true);
        return;
      }

      audio.volume = 0.5;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    const stopAudio = () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
      }
      setIsPlaying(false);
    };

    useImperativeHandle(ref, () => ({
      play: () => {
        hasAutoStartedRef.current = true;
        startAudio();
      },
    }));

    const toggleAudio = () => {
      if (isPlaying) {
        stopAudio();
      } else {
        startAudio();
      }
    };

    useEffect(() => {
      if (autoStartSignal && !hasAutoStartedRef.current) {
        hasAutoStartedRef.current = true;
        startAudio();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoStartSignal]);

    useEffect(() => {
      const audio = audioRef.current;
      return () => {
        if (audio) {
          audio.pause();
        }
      };
    }, []);

    return (
      <>
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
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
);

export default AudioController;
