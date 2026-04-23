import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Play, Pause, X } from "lucide-react";

interface HiddenVoiceMessageProps {
  audioSrc?: string;
}

const HiddenVoiceMessage = ({ audioSrc }: HiddenVoiceMessageProps) => {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  const floatingHearts = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    x: Math.random() * 80 + 10,
    delay: Math.random() * 2,
  }));

  return (
    <div className="w-full">
      <motion.button
        className="w-full bg-gradient-to-r from-primary to-romantic-purple text-primary-foreground py-4 px-6 rounded-2xl font-body font-semibold text-lg shadow-xl flex items-center justify-center gap-3"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen(true)}
      >
        <Mic size={20} />
        Tap for a secret message ❤️
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="bg-popover rounded-2xl p-8 shadow-2xl max-w-sm w-full text-center relative overflow-hidden"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="text-5xl mb-4">🎙️</div>
              <h3 className="font-romantic text-2xl text-foreground mb-2">
                I recorded something special for you.
              </h3>
              <p className="text-muted-foreground font-body text-sm mb-6">
                Press play to hear my voice ❤️
              </p>

              {audioSrc && <audio ref={audioRef} src={audioSrc} onEnded={() => setPlaying(false)} />}

              <motion.button
                className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-lg animate-pulse-glow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
              >
                {playing ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
              </motion.button>

              {playing &&
                floatingHearts.map((h) => (
                  <motion.span
                    key={h.id}
                    className="absolute pointer-events-none text-lg"
                    style={{ left: `${h.x}%`, bottom: 0 }}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -300, opacity: 0 }}
                    transition={{ duration: 3, delay: h.delay, repeat: Infinity }}
                  >
                    ❤️
                  </motion.span>
                ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HiddenVoiceMessage;
