"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";
import { CountdownTimer } from "@/components/birthday/CountdownTimer";
import { ReasonsConstellation } from "@/components/birthday/ReasonsConstellation";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet/30 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet via-lavender to-gold">
                {birthdayConfig.recipientName}
              </h1>
              <p className="text-2xl md:text-4xl text-lavender mb-4">
                {birthdayConfig.heroMessage}
              </p>
              <p className="text-lg md:text-xl text-off-white/70 max-w-2xl mx-auto">
                {birthdayConfig.heroSubtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-12"
            >
              {/* Floating birthday planet */}
              <motion.div
                className="w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 relative"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet to-purple-600 rounded-full" />
                <div className="absolute inset-0 bg-gradient-to-tl from-gold/50 to-transparent rounded-full blur-xl" />
                <div className="absolute inset-4 bg-gradient-to-br from-pink/30 to-transparent rounded-full" />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: "0 0 60px rgba(139, 92, 246, 0.6)",
                  }}
                  animate={{
                    boxShadow: [
                      "0 0 60px rgba(139, 92, 246, 0.6)",
                      "0 0 80px rgba(245, 158, 11, 0.8)",
                      "0 0 60px rgba(139, 92, 246, 0.6)",
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl">
                  🎂
                </div>
              </motion.div>

              <CountdownTimer />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/story">
                <MagneticButton>Begin the Journey</MagneticButton>
              </Link>
              <Link href="/surprise">
                <MagneticButton className="bg-gradient-to-r from-gold to-peach">
                  Skip to Surprise
                </MagneticButton>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-lavender"
          >
            <ArrowDown size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Reasons Constellation Section */}
      <ReasonsConstellation />

      {/* Transition to Story */}
      <section className="py-20 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6"
        >
          <p className="text-xl md:text-2xl text-lavender mb-8 max-w-3xl mx-auto">
            Every great universe has a story. Let&apos;s journey through ours...
          </p>
          <Link href="/story">
            <MagneticButton>Explore Our Story</MagneticButton>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
