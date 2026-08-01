"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { birthdayConfig } from "@/data/birthday";
import { getTimeUntilBirthday } from "@/lib/utils";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilBirthday(birthdayConfig.birthdayDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeUntilBirthday(birthdayConfig.birthdayDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (timeLeft.isPast) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <div className="text-6xl md:text-8xl mb-4">🎉</div>
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold mb-2">
          Happy Birthday!
        </h2>
        <p className="text-lavender text-lg">Today is your special day!</p>
      </motion.div>
    );
  }

  return (
    <div className="text-center">
      <h3 className="text-lavender text-sm md:text-base mb-4 uppercase tracking-wider">
        Birthday Countdown
      </h3>
      <div className="grid grid-cols-4 gap-3 md:gap-6">
        {[
          { label: "Days", value: timeLeft.days },
          { label: "Hours", value: timeLeft.hours },
          { label: "Minutes", value: timeLeft.minutes },
          { label: "Seconds", value: timeLeft.seconds },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass p-4 md:p-6 rounded-xl"
          >
            <div className="text-3xl md:text-5xl font-bold text-violet mb-2">
              {String(item.value).padStart(2, "0")}
            </div>
            <div className="text-xs md:text-sm text-lavender uppercase tracking-wide">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
