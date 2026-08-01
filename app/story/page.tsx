"use client";

import { motion } from "framer-motion";
import { birthdayConfig } from "@/data/birthday";
import { formatDate } from "@/lib/utils";

export default function StoryPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold">
            Our Story
          </h1>
          <p className="text-xl text-lavender max-w-2xl mx-auto">
            A journey through time, capturing the moments that brought us here
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet via-lavender to-gold hidden md:block" />

          {birthdayConfig.timeline.map((event, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`mb-16 md:mb-24 relative ${
                  isEven ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                }`}
              >
                <div className={`md:w-1/2 ${!isEven && "md:pl-16"} ${isEven && "md:pr-16"}`}>
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 bg-violet rounded-full border-4 border-midnight z-10"
                  />

                  <div className="glass p-8 rounded-2xl ml-16 md:ml-0 group hover:scale-105 transition-transform duration-300">
                    {/* Decorative icon */}
                    {event.decorativeIcon && (
                      <div className="text-4xl mb-4">{event.decorativeIcon}</div>
                    )}

                    {/* Date and period */}
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-violet/20 text-violet rounded-full text-sm font-medium mb-2">
                        {event.period || formatDate(event.date)}
                      </span>
                      <div className="text-xs text-lavender/70">{formatDate(event.date)}</div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold mb-3 text-off-white">
                      {event.title}
                    </h3>

                    {/* Mood */}
                    <div className="text-gold text-sm mb-4 italic">~ {event.mood} ~</div>

                    {/* Story */}
                    <p className="text-off-white/80 leading-relaxed">{event.story}</p>

                    {/* Image placeholder if exists */}
                    {event.image && (
                      <div className="mt-6 rounded-lg overflow-hidden">
                        <div className="w-full h-48 bg-gradient-to-br from-violet/20 to-gold/20 flex items-center justify-center text-lavender">
                          <span className="text-sm">Memory Photo</span>
                        </div>
                      </div>
                    )}

                    {/* Handwritten annotation effect */}
                    <motion.div
                      initial={{ opacity: 0, rotate: -5 }}
                      whileInView={{ opacity: 1, rotate: -2 }}
                      viewport={{ once: true }}
                      className="mt-4 text-peach/70 text-sm italic transform -rotate-2"
                    >
                      ✧ {event.mood} memory ✧
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Memory Film Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-violet">
            Memory Film Strip
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
            {birthdayConfig.timeline.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex-shrink-0 w-48 h-48 glass rounded-lg p-4 hover:scale-105 transition-transform cursor-pointer"
              >
                <div className="text-3xl mb-2">{event.decorativeIcon}</div>
                <div className="text-xs text-lavender mb-1">{event.period}</div>
                <div className="text-sm font-medium text-off-white line-clamp-2">
                  {event.title}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Then vs Now Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-violet">
            Then vs Now
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-peach">Then</h3>
              <p className="text-off-white/80 leading-relaxed">
                Two strangers with a shared love for coffee and good books, taking a chance
                on a simple conversation that would change everything.
              </p>
            </div>
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-gold">Now</h3>
              <p className="text-off-white/80 leading-relaxed">
                Best friends who&apos;ve weathered storms together, celebrated victories, and
                built a collection of memories that will last a lifetime.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation to next section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-lavender text-xl mb-6">
            Ready to explore the memories we&apos;ve captured?
          </p>
          <a
            href="/memories"
            className="inline-block px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform"
          >
            View Memory Constellation
          </a>
        </motion.div>
      </div>
    </div>
  );
}
