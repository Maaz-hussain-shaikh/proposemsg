import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import StarField from "@/components/StarField";

const TARGET_DATE = new Date("2026-03-23T00:00:00").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownPage: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const diff = TARGET_DATE - now;
      if (diff <= 0) {
        onComplete();
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [onComplete]);

  const blocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 bg-romantic-gradient overflow-hidden">
      <StarField />
      <FloatingHearts count={10} />

      <motion.div
        className="relative z-10 text-center max-w-lg"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="text-6xl mb-6 animate-pulse-glow inline-block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💝
        </motion.div>

        <h1 className="font-display text-3xl md:text-5xl font-bold text-gradient-romantic mb-4 glow-text">
          Something Special Is Waiting For You
        </h1>
        <p className="font-body text-muted-foreground text-lg md:text-xl mb-12">
          A surprise made only for you… opening on your birthday ✨
        </p>

        <div className="grid grid-cols-4 gap-3 md:gap-5 mb-8">
          {blocks.map((b) => (
            <motion.div
              key={b.label}
              className="bg-secondary/50 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-primary/20"
              whileHover={{ scale: 1.05 }}
            >
              <motion.span
                key={b.value}
                className="block font-display text-3xl md:text-5xl font-bold text-gradient-gold"
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {String(b.value).padStart(2, "0")}
              </motion.span>
              <span className="text-xs md:text-sm text-muted-foreground mt-1 block font-body">
                {b.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="text-sm text-muted-foreground italic font-body">
          23 March 2026 • Made with ❤️
        </p>
      </motion.div>
    </div>
  );
};

export default CountdownPage;
