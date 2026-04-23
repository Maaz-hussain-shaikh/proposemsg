import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, Heart } from "lucide-react";
import LoveMap from "./LoveMap";
import RomanticQuestions from "./RomanticQuestions"
import DigitalLoveScrapbook from "./DigitalLoveScrapbook";
import LoveLoop from "./LoveLoop";
interface SecretPasswordLovePageProps {
  secretWord?: string;
  loveLetter?: string;
}

const SecretPasswordLovePage = ({
  secretWord = "Iloveyou",
  loveLetter = "My dearest ,\n\nFrom the very first moment I met you, I knew my life would never be the same. You brought color to my world, warmth to my heart, and meaning to every single day.\n\nI love you more than all the stars in the sky, more than all the waves in the ocean, and more than words could ever express.\n\nYou are my today and all of my tomorrows.\n\nForever yours ❤️",
}: SecretPasswordLovePageProps) => {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === secretWord.toLowerCase()) {
      setUnlocked(true);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const floatingHearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 3,
    size: Math.random() * 12 + 12,
  }));
  const images = [
    "/photo/papak.png", // apni image path daal
    "/photo/papa2.png",
    "/photo/papa3.png",
  ];

  const handleDownload = () => {
    images.forEach((img, index) => {
      const link = document.createElement("a");
      link.href = img;
      link.download = `memory_${index + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <div className="relative w-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl flex items-center justify-center p-2 lg:p-6">
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            className="text-center max-w-sm w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: shake ? [0, -10, 10, -10, 10, 0] : 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: shake ? 0.4 : 0.3 }}
          >
            <motion.div
              className="text-5xl mb-4 inline-block"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Lock className="w-16 h-16 text-primary mx-auto" />
            </motion.div>
            <h2 className="font-romantic text-2xl text-foreground mb-6">
              This letter is locked with love
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter the secret word"
                className="w-full px-4 py-3 rounded-2xl bg-popover border border-border text-foreground font-body text-center focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <motion.button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-body font-semibold shadow-lg w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Unlock ❤️
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            className="text-center  w-full relative"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
          >
            <Unlock className="w-10 h-10 text-primary mx-auto mb-2" />
            <Heart className="w-6 h-6 text-primary mx-auto mb-4 animate-heartbeat" />
            <div className="bg-popover/90 backdrop-blur-sm rounded-2xl py-2 px-2 shadow-xl border border-border ">
              <p className="font-romantic text-lg text-foreground whitespace-pre-line leading-relaxed">
                {loveLetter}
              </p>
              <LoveMap />
              <DigitalLoveScrapbook />
              <RomanticQuestions />
              <div className="flex justify-center items-center mt-4 ">
                <button
                  onClick={handleDownload}
                  className="px-4 py-3 rounded-2xl text-white text-lg font-semibold 
        bg-gradient-to-r from-pink-500 to-red-500 
        shadow-xl hover:scale-105 transition-all duration-300"
                >
                  🎁 Open
                </button>

                
              </div>
            
            </div>
            <LoveLoop />
            {floatingHearts.map((h) => (
              <motion.span
                key={h.id}
                className="absolute pointer-events-none"
                style={{ left: `${h.x}%`, bottom: 0, fontSize: h.size }}
                initial={{ y: 0, opacity: 0.8 }}
                animate={{ y: -400, opacity: 0 }}
                transition={{ duration: 4, delay: h.delay, repeat: Infinity }}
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

export default SecretPasswordLovePage;
