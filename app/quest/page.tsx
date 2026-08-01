"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Trophy, Lock, Unlock } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function QuestPage() {
  const [questProgress, setQuestProgress] = useLocalStorage("questProgress", {
    starsCollected: 0,
    completedChallenges: [] as number[],
  });
  
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const totalStars = birthdayConfig.questSettings.totalStars;
  const isQuestComplete = questProgress.starsCollected >= totalStars;
  const devMode = birthdayConfig.questSettings.devModeUnlocked;

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    const question = birthdayConfig.triviaQuestions[currentChallenge];
    const correct = selectedAnswer === question.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct && !questProgress.completedChallenges.includes(currentChallenge)) {
      const newProgress = {
        starsCollected: questProgress.starsCollected + 1,
        completedChallenges: [...questProgress.completedChallenges, currentChallenge],
      };
      setQuestProgress(newProgress);

      if (newProgress.starsCollected >= totalStars) {
        setShowCelebration(true);
      }
    }
  };

  const handleNextChallenge = () => {
    setShowResult(false);
    setSelectedAnswer(null);
    if (currentChallenge < birthdayConfig.triviaQuestions.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
    }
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
            Birthday Quest
          </h1>
          <p className="text-xl text-lavender">
            Collect all {totalStars} memory stars to unlock the final surprise
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-6 rounded-2xl mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-lavender font-medium">Quest Progress</span>
            <span className="text-gold font-bold">
              {questProgress.starsCollected} / {totalStars} ⭐
            </span>
          </div>
          <div className="h-4 bg-deep-space rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(questProgress.starsCollected / totalStars) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-violet to-gold"
            />
          </div>
          
          <div className="flex gap-2 mt-6 justify-center">
            {Array.from({ length: totalStars }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {index < questProgress.starsCollected ? (
                  <Star className="text-gold fill-gold" size={32} />
                ) : (
                  <Star className="text-lavender/30" size={32} />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quest Complete Celebration */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass p-12 rounded-2xl text-center mb-12"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                <Trophy className="mx-auto text-gold mb-4" size={80} />
              </motion.div>
              <h2 className="text-4xl font-bold text-gold mb-4">Quest Complete! 🎉</h2>
              <p className="text-lavender text-lg mb-6">
                You&apos;ve collected all the memory stars!
              </p>
              <a
                href="/surprise"
                className="inline-block px-8 py-4 bg-gradient-to-r from-gold to-peach text-midnight rounded-full font-bold hover:scale-105 transition-transform"
              >
                Unlock Your Surprise
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trivia Challenge */}
        {!isQuestComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="mb-6">
              <span className="text-sm text-lavender">
                Challenge {currentChallenge + 1} of {birthdayConfig.triviaQuestions.length}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-off-white mb-8">
              {birthdayConfig.triviaQuestions[currentChallenge]?.question}
            </h2>

            <div className="space-y-4 mb-6">
              {birthdayConfig.triviaQuestions[currentChallenge]?.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => !showResult && setSelectedAnswer(index)}
                  whileHover={{ scale: showResult ? 1 : 1.02 }}
                  whileTap={{ scale: showResult ? 1 : 0.98 }}
                  disabled={showResult}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    showResult
                      ? index === birthdayConfig.triviaQuestions[currentChallenge].correctAnswer
                        ? "bg-green-500/20 border-2 border-green-500"
                        : selectedAnswer === index
                        ? "bg-red-500/20 border-2 border-red-500"
                        : "bg-deep-space/50 border border-violet/20"
                      : selectedAnswer === index
                      ? "bg-violet border-2 border-violet"
                      : "bg-deep-space/50 border border-violet/30 hover:border-violet"
                  }`}
                >
                  <span className="text-off-white font-medium">{option}</span>
                </motion.button>
              ))}
            </div>

            {birthdayConfig.triviaQuestions[currentChallenge]?.hint && !showResult && (
              <p className="text-gold text-sm italic mb-6">
                💡 Hint: {birthdayConfig.triviaQuestions[currentChallenge].hint}
              </p>
            )}

            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.button
                  key="submit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={handleAnswerSubmit}
                  disabled={selectedAnswer === null}
                  className="w-full px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  Submit Answer
                </motion.button>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  {isCorrect ? (
                    <>
                      <div className="text-6xl mb-4">⭐</div>
                      <h3 className="text-2xl font-bold text-gold mb-2">Correct!</h3>
                      <p className="text-lavender mb-6">You earned a memory star!</p>
                    </>
                  ) : (
                    <>
                      <div className="text-6xl mb-4">💭</div>
                      <h3 className="text-2xl font-bold text-off-white mb-2">Not quite!</h3>
                      <p className="text-lavender mb-6">Keep trying, you can do this!</p>
                    </>
                  )}
                  
                  {currentChallenge < birthdayConfig.triviaQuestions.length - 1 && (
                    <button
                      onClick={handleNextChallenge}
                      className="px-8 py-4 bg-gradient-to-r from-violet to-purple-600 text-off-white rounded-full font-medium hover:scale-105 transition-transform"
                    >
                      Next Challenge
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Surprise Access Status */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          {isQuestComplete || devMode ? (
            <div className="glass p-6 rounded-2xl inline-block">
              <Unlock className="inline-block text-gold mb-2" size={32} />
              <p className="text-gold font-medium">Surprise Page Unlocked!</p>
              <a
                href="/surprise"
                className="inline-block mt-4 px-8 py-3 bg-gradient-to-r from-gold to-peach text-midnight rounded-full font-medium hover:scale-105 transition-transform"
              >
                View Surprise
              </a>
            </div>
          ) : (
            <div className="glass p-6 rounded-2xl inline-block">
              <Lock className="inline-block text-lavender/50 mb-2" size={32} />
              <p className="text-lavender/70">
                Complete the quest to unlock the final surprise
              </p>
            </div>
          )}
        </motion.div>

        {devMode && (
          <div className="mt-6 text-center">
            <p className="text-xs text-lavender/50">
              Developer mode: Surprise page accessible without completing quest
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
