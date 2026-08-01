"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

export function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && birthdayConfig.music.enabled) {
      try {
        audioRef.current = new Audio(birthdayConfig.music.audioPath);
        audioRef.current.loop = true;
        audioRef.current.volume = 0.3;
        
        // Handle audio loading errors gracefully
        audioRef.current.addEventListener("error", () => {
          audioRef.current = null;
        });
      } catch {
        // Audio file not available
        audioRef.current = null;
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Audio playback requires user interaction
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!birthdayConfig.music.enabled) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 glass p-4 rounded-full flex items-center gap-3"
    >
      <button
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-violet hover:bg-violet/80 transition-colors text-off-white"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>
      
      {isPlaying && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "auto", opacity: 1 }}
          className="flex items-center gap-2"
        >
          <button
            onClick={toggleMute}
            className="text-violet hover:text-lavender transition-colors"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <span className="text-sm text-off-white/80">
            {birthdayConfig.music.title}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
