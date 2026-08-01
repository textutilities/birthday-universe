"use client";

import { motion } from "framer-motion";
import { birthdayConfig } from "@/data/birthday";

export function ReasonsConstellation() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet via-lavender to-gold">
            Reasons This Universe Is Better With You
          </h2>
          <p className="text-lavender text-lg md:text-xl max-w-2xl mx-auto">
            A constellation of all the ways you light up the world
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {birthdayConfig.reasons.map((reason, index) => (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                className="glass p-6 rounded-2xl relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-3xl mb-3">✨</div>
                  <p className="text-off-white/90 leading-relaxed">
                    {reason.text}
                  </p>
                </div>
                
                <motion.div
                  className="absolute -top-2 -right-2 w-8 h-8 bg-gold rounded-full flex items-center justify-center text-midnight font-bold text-sm"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {reason.id}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Connecting lines for constellation effect */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 hidden lg:block">
            {birthdayConfig.reasons.slice(0, -1).map((_, index) => (
              <motion.line
                key={index}
                x1={`${(index % 3) * 33 + 16}%`}
                y1={`${Math.floor(index / 3) * 25 + 12}%`}
                x2={`${((index + 1) % 3) * 33 + 16}%`}
                y2={`${Math.floor((index + 1) / 3) * 25 + 12}%`}
                stroke="url(#gradient)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.2 }}
              />
            ))}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
}
