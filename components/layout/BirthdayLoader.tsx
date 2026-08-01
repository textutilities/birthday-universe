"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayConfig } from "@/data/birthday";
import { getInitials } from "@/lib/utils";

export function BirthdayLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const initials = getInitials(birthdayConfig.recipientName);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-midnight"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-8"
            >
              <div className="text-7xl font-bold text-violet">
                {initials}
              </div>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 blur-xl bg-violet opacity-50"
              />
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-lavender text-lg"
            >
              Preparing something magical...
            </motion.p>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ delay: 0.5, duration: 2, ease: "easeInOut" }}
              className="mx-auto mt-6 h-1 bg-gradient-to-r from-violet to-gold rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
