"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Share2 } from "lucide-react";
import confetti from "canvas-confetti";
import { birthdayConfig } from "@/data/birthday";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function SurprisePage() {
  const [questProgress] = useLocalStorage("questProgress", { starsCollected: 0, completedChallenges: [] });
  const [wishMade, setWishMade] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);

  const isUnlocked = 
    questProgress.starsCollected >= birthdayConfig.questSettings.totalStars ||
    birthdayConfig.questSettings.devModeUnlocked;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding) {
      interval = setInterval(() => {
        setHoldProgress((prev) => {
          if (prev >= 100) {
            setIsHolding(false);
            handleWishComplete();
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }
    return undefined;
  }, [isHolding]);

  const handleWishComplete = () => {
    setWishMade(true);
    
    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#8B5CF6", "#F59E0B", "#EC4899"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#8B5CF6", "#F59E0B", "#EC4899"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => setSurpriseRevealed(true), 1000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${birthdayConfig.recipientName}'s Birthday Universe`,
          text: "Check out this amazing birthday website!",
          url: window.location.origin,
        });
      } catch {
        // Share was cancelled or failed
      }
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert("Link copied to clipboard!");
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-2xl mx-auto px-6"
        >
          <div className="text-8xl mb-8">🔒</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-violet">
            Surprise Locked
          </h1>
          <p className="text-xl text-lavender mb-8">
            Complete the Birthday Quest to unlock this special surprise!
          </p>
          <a
            href="/quest"
            className="inline-block px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform"
          >
            Go to Quest
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatePresence mode="wait">
          {!wishMade ? (
            <motion.div
              key="wish-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[70vh] flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="text-5xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold">
                    {birthdayConfig.finalMessage}
                  </h1>
                </motion.div>

                {/* Interactive Candle */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="relative my-12"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 blur-2xl bg-gold/50"
                  />
                  
                  <div className="relative">
                    {/* Flame */}
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        y: [0, -5, 0],
                      }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="mx-auto w-16 h-24 bg-gradient-to-t from-gold via-peach to-yellow-200 rounded-full blur-sm"
                    />
                    
                    {/* Candle */}
                    <div className="mx-auto w-8 h-32 bg-gradient-to-b from-violet to-purple-600 rounded-b-lg" />
                  </div>
                </motion.div>

                <p className="text-lavender text-lg mb-8 max-w-xl mx-auto">
                  Hold the button below and make a wish
                </p>

                {/* Hold Button */}
                <div className="relative inline-block">
                  <button
                    onMouseDown={() => setIsHolding(true)}
                    onMouseUp={() => setIsHolding(false)}
                    onMouseLeave={() => setIsHolding(false)}
                    onTouchStart={() => setIsHolding(true)}
                    onTouchEnd={() => setIsHolding(false)}
                    className="relative px-12 py-6 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-bold text-lg hover:scale-105 transition-transform overflow-hidden"
                  >
                    <span className="relative z-10">
                      {isHolding ? "Making a wish..." : "Hold to Wish"}
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-gold to-peach"
                      initial={{ width: "0%" }}
                      animate={{ width: `${holdProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </button>
                  
                  {isHolding && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-gold">
                      {Math.floor(holdProgress)}%
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="reveal-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Celebration Header */}
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-12"
              >
                <div className="text-7xl mb-6">🎉</div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold">
                  Happy Birthday, {birthdayConfig.recipientName}!
                </h1>
              </motion.div>

              {/* Final Letter */}
              {surpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass p-8 md:p-12 rounded-2xl mb-12"
                >
                  <Heart className="mx-auto text-pink mb-6" size={48} />
                  <div className="prose prose-invert max-w-none">
                    <div className="text-off-white/90 leading-relaxed whitespace-pre-line text-center md:text-left">
                      {birthdayConfig.finalLetter}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Gift Reveal */}
              {surpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="glass p-8 rounded-2xl text-center mb-12"
                >
                  <Sparkles className="mx-auto text-gold mb-4" size={48} />
                  <h2 className="text-3xl font-bold text-violet mb-4">
                    {birthdayConfig.finalGift.title}
                  </h2>
                  <p className="text-lavender text-lg mb-6 max-w-2xl mx-auto">
                    {birthdayConfig.finalGift.description}
                  </p>
                  <div className="inline-block px-6 py-3 bg-gradient-to-r from-violet/20 to-gold/20 rounded-full border border-violet/30">
                    <span className="text-gold font-medium">{birthdayConfig.finalGift.type}</span>
                  </div>
                </motion.div>
              )}

              {/* Photo Collage Grid */}
              {surpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="mb-12"
                >
                  <h3 className="text-2xl font-bold text-center mb-8 text-lavender">
                    Moments We&apos;ll Treasure Forever
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {birthdayConfig.memories.slice(0, 8).map((memory, index) => (
                      <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.1 + index * 0.1 }}
                        className="aspect-square bg-gradient-to-br from-violet/30 to-gold/30 rounded-lg flex items-center justify-center glass"
                      >
                        <span className="text-4xl">📸</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Share & Replay */}
              {surpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <button
                    onClick={() => {
                      setWishMade(false);
                      setSurpriseRevealed(false);
                      setHoldProgress(0);
                    }}
                    className="px-8 py-4 glass text-violet rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <Sparkles size={20} />
                    Make Another Wish
                  </button>
                  <button
                    onClick={handleShare}
                    className="px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <Share2 size={20} />
                    Share This Experience
                  </button>
                </motion.div>
              )}

              {/* Final Message */}
              {surpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="mt-20 text-center"
                >
                  <p className="text-2xl text-lavender italic max-w-3xl mx-auto">
                    &quot;This page ends here. Your story doesn&apos;t.&quot;
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
