import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex?: number;
}

const QUESTIONS: QuizQuestion[] = [
  { question: "Who loves more?", options: ["Me", "You"], correctIndex: 0 },
  { question: "Who said 'I love you' first?", options: ["Me", "You"] },
  { question: "Who's the better cook?", options: ["Me", "You"] },
  { question: "Who misses the other more?", options: ["Me", "Obviously me"] },
  { question: "Will you stay with me forever?", options: ["YES", "OF COURSE"] },
];

const InteractiveCoupleQuiz = () => {
  const [current, setCurrent] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleAnswer = () => {
    setShowHeart(true);
    setTimeout(() => {
      setShowHeart(false);
      if (current < QUESTIONS.length - 1) {
        setCurrent((p) => p + 1);
      } else {
        setFinished(true);
      }
    }, 800);
  };

  const celebration = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    emoji: ["❤️", "💕", "🎉", "✨", "💖"][i % 5],
    delay: Math.random() * 1.5,
  }));

  return (
    <div className="relative w-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={current}
            className="text-center max-w-sm relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <p className="text-muted-foreground text-sm mb-2 font-body">
              {current + 1} / {QUESTIONS.length}
            </p>
            <h2 className="font-romantic text-3xl text-foreground mb-8">
              {QUESTIONS[current].question}
            </h2>
            <div className="flex gap-4 justify-center">
              {QUESTIONS[current].options.map((opt, i) => (
                <motion.button
                  key={i}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-body font-semibold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAnswer}
                >
                  {opt}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {showHeart && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 1 }}
                  exit={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-6xl">❤️</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            className="text-center relative z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring" }}
          >
            <motion.div
              className="text-6xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉💕
            </motion.div>
            <h2 className="font-romantic text-3xl text-foreground mb-2">
              You're the perfect match!
            </h2>
            <p className="text-muted-foreground font-body">We belong together ❤️</p>

            {celebration.map((c) => (
              <motion.span
                key={c.id}
                className="absolute pointer-events-none text-xl"
                style={{ left: `${c.x}%`, bottom: 0 }}
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: -500, opacity: 0 }}
                transition={{ duration: 3, delay: c.delay, repeat: Infinity }}
              >
                {c.emoji}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveCoupleQuiz;
