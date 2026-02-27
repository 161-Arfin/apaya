"use client";

import { useState, useEffect, useRef } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;
    audio.loop = true;

    // Try autoplay on first load
    const tryAutoplay = () => {
      audio.play().then(() => {
        setIsPlaying(true);
        setHasInteracted(true);
      }).catch(() => {
        // Autoplay blocked — wait for user interaction
      });
    };

    tryAutoplay();
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!hasInteracted) {
      setHasInteracted(true);
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/love-story.mp3" preload="auto" />

      <button
        onClick={toggle}
        title={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        style={{
          background: "rgba(26, 15, 46, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(198, 167, 94, 0.3)",
          boxShadow: isPlaying
            ? "0 0 20px rgba(198, 167, 94, 0.2)"
            : "none",
        }}
      >
        {isPlaying ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="3" y="2" width="3" height="12" rx="1" fill="#C6A75E" />
            <rect x="10" y="2" width="3" height="12" rx="1" fill="#C6A75E" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 2L13 8L4 14V2Z" fill="#C6A75E" />
          </svg>
        )}

        {/* Pulsing ring when playing */}
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{
              border: "1px solid rgba(198, 167, 94, 0.3)",
              animationDuration: "2s",
            }}
          />
        )}
      </button>
    </>
  );
}
