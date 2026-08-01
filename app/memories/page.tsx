"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";
import { formatDate } from "@/lib/utils";

export default function MemoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const filteredMemories = selectedCategory === "All"
    ? birthdayConfig.memories
    : birthdayConfig.memories.filter((m) => m.category === selectedCategory);

  const handlePrevious = () => {
    if (lightboxImage === null) return;
    const currentIndex = filteredMemories.findIndex((m) => m.id === lightboxImage);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredMemories.length - 1;
    setLightboxImage(filteredMemories[prevIndex].id);
  };

  const handleNext = () => {
    if (lightboxImage === null) return;
    const currentIndex = filteredMemories.findIndex((m) => m.id === lightboxImage);
    const nextIndex = currentIndex < filteredMemories.length - 1 ? currentIndex + 1 : 0;
    setLightboxImage(filteredMemories[nextIndex].id);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold">
            Memory Constellation
          </h1>
          <p className="text-xl text-lavender max-w-2xl mx-auto">
            A galaxy of moments we&apos;ve shared together
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {birthdayConfig.memoryCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? "bg-violet text-off-white shadow-lg scale-105"
                  : "glass text-lavender hover:bg-violet/20"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {filteredMemories.map((memory, index) => (
            <motion.div
              key={memory.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setLightboxImage(memory.id)}
              className="break-inside-avoid cursor-pointer group relative"
            >
              <div className="glass rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300">
                {/* Image Placeholder */}
                <div className="w-full aspect-square bg-gradient-to-br from-violet/30 to-gold/30 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-deep-space/50" />
                  <span className="text-4xl z-10">📸</span>
                  {memory.isFavorite && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="text-2xl">⭐</span>
                    </div>
                  )}
                </div>
                
                {/* Caption */}
                <div className="p-4">
                  <p className="text-off-white font-medium mb-2">{memory.caption}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-lavender/70">{formatDate(memory.date)}</span>
                    <span className="text-violet text-xs px-2 py-1 bg-violet/20 rounded-full">
                      {memory.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-midnight/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
              onClick={() => setLightboxImage(null)}
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 text-off-white hover:text-violet transition-colors"
                aria-label="Close"
              >
                <X size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-off-white hover:text-violet transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={48} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-off-white hover:text-violet transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={48} />
              </button>

              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full"
              >
                {filteredMemories
                  .filter((m) => m.id === lightboxImage)
                  .map((memory) => (
                    <div key={memory.id} className="glass rounded-2xl overflow-hidden">
                      <div className="w-full aspect-video bg-gradient-to-br from-violet/30 to-gold/30 flex items-center justify-center">
                        <span className="text-6xl">📸</span>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-off-white mb-2">
                          {memory.caption}
                        </h3>
                        <div className="flex items-center gap-4 text-lavender">
                          <span>{formatDate(memory.date)}</span>
                          <span>•</span>
                          <span>{memory.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-lavender text-xl mb-6">
            Want to read heartfelt messages?
          </p>
          <a
            href="/wishes"
            className="inline-block px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform"
          >
            Open Birthday Wishes
          </a>
        </motion.div>
      </div>
    </div>
  );
}
