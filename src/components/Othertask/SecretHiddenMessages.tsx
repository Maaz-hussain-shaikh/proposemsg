import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MESSAGES = [
  "You are the most beautiful chapter of my life ❤️",
  "My heart feels at home whenever I’m with you 💕",
  "Loving you is the best decision my heart ever made 💖",
  "You make ordinary moments feel magical ✨",
  "I never believed in perfect until I met you 💓",
  "Your smile is my favorite place in the world 😊",
  "Every love story is beautiful, but ours is my favorite ❤️",
  "I didn’t plan to fall for you, but I’m glad I did 💕",
  "With you, every moment feels special 🥰",
  "You are the peace my heart was searching for 💖",
  "I could spend forever just looking at you 😍",
  "My favorite place in the world is next to you ❤️",
  "You are the reason my heart smiles every day 💕",
  "I fall for you more every time I see you 💓",
  "You make my world brighter just by being in it ✨",
  "Loving you feels like the most natural thing ever ❤️",
  "Your presence makes everything feel right 💖",
  "I didn’t know what love was until I met you 💕",
  "If love had a face, it would look like you 😍",
  "You are the calm to my chaos 💓",
  "You make my heart feel safe and alive at the same time ❤️",
  "Every day with you is a new reason to smile 😊",
  "I love the way you make my heart feel 💖",
  "You are the best part of my every day 💕",
  "My heart chose you without any doubt 💓",
  "Being yours is my favorite feeling ❤️",
  "You turned my ordinary life into something beautiful ✨",
  "I want every tomorrow to start with you 💖",
  "You are my favorite notification ❤️",
  "I love you more than words can ever explain 💕",
  "My heart found its missing piece in you 💓",
  "You are my little piece of happiness 😊",
  "Life feels perfect when you are around ❤️",
  "You are my sweetest addiction 💖",
  "The best part of my day is thinking about you 💕",
  "You are the dream I never want to wake up from 💓",
  "Your love feels like home ❤️",
  "You are the most precious thing in my life 💖",
  "Every second with you is a blessing 💕",
  "You make my heart race and calm at the same time 💓",
  "I never get tired of loving you ❤️",
  "You are the reason my world feels complete 💖",
  "I smile a little more because of you 😊",
  "Your love makes my soul peaceful 💕",
  "If I had to choose again, I’d still choose you 💓",
  "You are my forever favorite person ❤️",
  "I want to grow old loving you 💖",
  "You make my life feel like a beautiful story ✨",
  "Loving you is the best part of my life 💕",
  "You are my today, tomorrow, and forever ❤️"
];

const SECRET_MESSAGE =
  "Congratulations, you discovered my secret love note ❤️\nI love you more than words can ever explain.";

const LONG_PRESS_MESSAGE = "I can't imagine a future without you in it mehvish. ";

const CELEBRATION_MESSAGE = "Uff yarr itni mahobbat itte sare message padh liye 🥺❤️";
const interval_MESSAGE = "Bahot sare message hai meri jaan abhi to adhe hi hue hai 😆😉";

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

const SecretHiddenMessages = () => {
  const [popup, setPopup] = useState<string | null>(null);
  const [hearts, setHearts] = useState<FloatingHeart[]>(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 15,
      size: Math.random() * 20 + 24,
      delay: Math.random() * 3,
    }))
  );
  const [clickCount, setClickCount] = useState(0);
  const [secretTaps, setSecretTaps] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showPopup = useCallback((msg: string) => {
    setPopup(msg);
    setTimeout(() => setPopup(null), 3000);
  }, []);

  const handleHeartClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const newCount = clickCount + 1;
      setClickCount(newCount);

      if (newCount >= 50) {
        setCelebrating(true);
        showPopup(CELEBRATION_MESSAGE);
        setClickCount(0);
        setTimeout(() => setCelebrating(false), 4000);
      } else if (newCount == 25){
        setCelebrating(true);
        showPopup(interval_MESSAGE);
        setTimeout(() => setCelebrating(false), 4000);
      }else {
        showPopup(MESSAGES[newCount]);
      }
    },
    [clickCount, showPopup]
  );

  const handleLongPressStart = useCallback(() => {
    longPressTimer.current = setTimeout(() => {
      showPopup(LONG_PRESS_MESSAGE);
    }, 2000);
  }, [showPopup]);

  const handleLongPressEnd = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  }, []);

  const handleSecretTap = useCallback(() => {
    const newTaps = secretTaps + 1;
    setSecretTaps(newTaps);
    if (newTaps >= 3) {
      showPopup(SECRET_MESSAGE);
      setSecretTaps(0);
    }
  }, [secretTaps, showPopup]);

  const confettiPieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ["#e91e63", "#f48fb1", "#ce93d8", "#ff6090", "#ff80ab"][i % 5],
    delay: Math.random() * 0.5,
    size: Math.random() * 8 + 4,
  }));

  return (
    <div className="relative w-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl">
      {/* Secret tap area */}
      <div
        className="absolute inset-0 z-0 cursor-default"
        onClick={handleSecretTap}
      />

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute cursor-pointer z-10 select-none"
          style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.3 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleHeartClick}
          onMouseDown={handleLongPressStart}
          onMouseUp={handleLongPressEnd}
          onMouseLeave={handleLongPressEnd}
          onTouchStart={handleLongPressStart}
          onTouchEnd={handleLongPressEnd}
        >
          <span style={{ fontSize: heart.size }} className="drop-shadow-lg">
            ❤️
          </span>
        </motion.div>
      ))}

      {/* Celebration confetti */}
      <AnimatePresence>
        {celebrating &&
          confettiPieces.map((p) => (
            <motion.div
              key={`confetti-${p.id}`}
              className="absolute z-30 rounded-full"
              style={{
                left: `${p.x}%`,
                top: -10,
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{ y: 500, opacity: 0, rotate: 720 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 + Math.random(), delay: p.delay }}
            />
          ))}
      </AnimatePresence>

      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center z-5 pointer-events-none">
        <p className="font-romantic text-2xl text-romantic opacity-30">
          Tap the hearts...
        </p>
      </div>

      {/* Popup */}
      <AnimatePresence>
        {popup && (
          <motion.div
            className="absolute inset-0 z-40 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-popover/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-sm text-center border border-border"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
            >
              <p className="font-romantic text-xl text-foreground whitespace-pre-line">
                {popup}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SecretHiddenMessages;
