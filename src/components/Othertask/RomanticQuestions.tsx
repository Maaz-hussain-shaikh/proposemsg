import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS = [
  "Would you like to travel the world with me and collect memories instead of things?",
  "Kya tum meri family ka khayal mere se bhi zada rakho gi?",
  "Puri life mere sath loyal rahoo gi ?",
  "Abhi  me financial depandent nhi ho jab tk stable nhi hota jab tak sabr kro gi ",
  "Mere dream pura karne me meri madad kro gi? (note :-tmhare dream bhi mere hi hai)",
  "har situation me pehle meri baat mano gi?",
  "Meri gym patner bano gi?",
  "One day, will you walk with me in Makkah and perform Umrah together?",
  "When life becomes difficult, will you still choose to stand beside me?",
  "Will you promise to always try to understand me, just like I promise to understand you?",
  "Do you see us growing old together while still loving each other the same way?",
  "Would you like us to build a home where Allah’s blessings are always present?",
  "Will you remind me to pray when I get busy with life?",
  "Would you make dua for us so that Allah keeps our hearts connected forever?",
  "Do you want us to become better Muslims together after marriage?",
  "Would you like to start a journey where we support each other in both dunya and akhirah?",
];

const RomanticQuestions = () => {
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleYes = () => {
    if (current < QUESTIONS.length - 1) {
      setCurrent((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const floatingHearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    size: Math.random() * 16 + 16,
  }));

  return (
    <div className="relative mt-4 w-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={current}
            className="text-center max-w-md"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-muted-foreground text-sm mb-2 font-body">
              Question {current + 1} of {QUESTIONS.length}
            </p>
            <h2 className="font-romantic text-3xl text-foreground mb-8">
              {QUESTIONS[current]}
            </h2>
            <motion.button
              className="bg-primary text-primary-foreground px-10 py-3 rounded-2xl font-body font-semibold text-lg shadow-lg animate-pulse-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
            >
              YES ❤️
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="finished"
            className="text-center relative z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-6xl mb-4"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💕
            </motion.div>
            <h2 className="font-romantic text-3xl text-foreground mb-2">
              You said YES to everything!
            </h2>
            <p className="text-muted-foreground font-body">
              My heart is full because of you ❤️
            </p>
            {floatingHearts.map((h) => (
              <motion.span
                key={h.id}
                className="absolute pointer-events-none"
                style={{ left: `${h.x}%`, bottom: 0, fontSize: h.size }}
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: -500, opacity: 0 }}
                transition={{ duration: 3, delay: h.delay, repeat: Infinity }}
              >
                ❤️
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RomanticQuestions;
