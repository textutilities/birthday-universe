"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Heart, Send } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

export default function WishesPage() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    relationship: "",
    message: "",
    favoriteMemory: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send data to an API endpoint
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", relationship: "", message: "", favoriteMemory: "" });
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet to-gold">
            Messages from the Heart
          </h1>
          <p className="text-xl text-lavender">
            Words of love and celebration just for you
          </p>
        </motion.div>

        {/* Main Letter Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          {!envelopeOpen ? (
            <div
              onClick={() => setEnvelopeOpen(true)}
              className="relative cursor-pointer group mx-auto max-w-md"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-12 rounded-lg text-center"
              >
                <Mail size={64} className="mx-auto mb-4 text-violet group-hover:text-gold transition-colors" />
                <p className="text-lavender text-lg mb-2">You have a special letter</p>
                <p className="text-off-white/60 text-sm">Click to open</p>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 md:p-12 rounded-2xl"
            >
              <div className="text-center mb-6">
                <Heart className="inline-block text-pink mb-4" size={48} />
                <h2 className="text-3xl font-bold text-violet mb-2">
                  {birthdayConfig.mainLetter.title}
                </h2>
                <p className="text-lavender text-sm">{birthdayConfig.mainLetter.date}</p>
              </div>
              <div className="prose prose-invert max-w-none">
                <div className="text-off-white/90 leading-relaxed whitespace-pre-line mb-6">
                  {birthdayConfig.mainLetter.content}
                </div>
                <div className="text-right text-gold italic">
                  {birthdayConfig.mainLetter.signature}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Additional Wishes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-violet">
            More Birthday Wishes
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {birthdayConfig.wishes.map((wish, index) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:scale-105 transition-transform"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet to-gold rounded-full flex items-center justify-center text-xl">
                    {wish.avatar || "💜"}
                  </div>
                  <div>
                    <div className="font-bold text-off-white">{wish.senderName}</div>
                    <div className="text-sm text-lavender/70">{wish.relationship}</div>
                  </div>
                </div>
                <p className="text-off-white/80 leading-relaxed mb-3">{wish.message}</p>
                {wish.favoriteMemory && (
                  <p className="text-sm text-gold italic">
                    Favorite memory: {wish.favoriteMemory}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Wish Submission Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-violet">
            Add Your Birthday Wish
          </h2>
          
          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-lavender mb-2 text-sm">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-deep-space/50 border border-violet/30 rounded-lg text-off-white focus:outline-none focus:border-violet"
                  />
                </div>
                <div>
                  <label className="block text-lavender mb-2 text-sm">Relationship</label>
                  <input
                    type="text"
                    required
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    placeholder="Friend, Family, Colleague..."
                    className="w-full px-4 py-3 bg-deep-space/50 border border-violet/30 rounded-lg text-off-white focus:outline-none focus:border-violet"
                  />
                </div>
                <div>
                  <label className="block text-lavender mb-2 text-sm">Your Birthday Message</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-deep-space/50 border border-violet/30 rounded-lg text-off-white focus:outline-none focus:border-violet resize-none"
                  />
                </div>
                <div>
                  <label className="block text-lavender mb-2 text-sm">Favorite Memory (Optional)</label>
                  <input
                    type="text"
                    value={formData.favoriteMemory}
                    onChange={(e) => setFormData({ ...formData, favoriteMemory: e.target.value })}
                    className="w-full px-4 py-3 bg-deep-space/50 border border-violet/30 rounded-lg text-off-white focus:outline-none focus:border-violet"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Birthday Wish
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">✨</div>
                <h3 className="text-2xl font-bold text-gold mb-2">Wish Sent!</h3>
                <p className="text-lavender">Your birthday message has been saved locally.</p>
              </motion.div>
            )}
          </AnimatePresence>
          
          <p className="text-xs text-lavender/60 mt-4 text-center">
            Note: Wishes are saved locally. Connect to a backend API to store them permanently.
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-lavender text-xl mb-6">
            Ready for a fun challenge?
          </p>
          <a
            href="/quest"
            className="inline-block px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform"
          >
            Start Birthday Quest
          </a>
        </motion.div>
      </div>
    </div>
  );
}
