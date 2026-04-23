import React, { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

interface ScratchCardProps {
  message: string;
  index: number;
}

const ScratchCard: React.FC<ScratchCardProps> = ({ message, index }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratching, setScratching] = useState(false);
  const scratchedRef = useRef(0);

  const emojis = ["💕", "🌹", "💖", "✨", "🥰"];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    // Draw scratch overlay
    const gradient = ctx.createLinearGradient(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    gradient.addColorStop(0, "hsl(340, 60%, 80%)");
    gradient.addColorStop(1, "hsl(340, 70%, 75%)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

    // Draw text
    ctx.fillStyle = "hsl(340, 30%, 95%)";
    ctx.font = "bold 16px Quicksand, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch Me 💌", canvas.offsetWidth / 2, canvas.offsetHeight / 2 - 10);
    ctx.font = "12px Quicksand, sans-serif";
    ctx.fillText("✨ ✨ ✨", canvas.offsetWidth / 2, canvas.offsetHeight / 2 + 15);
  }, [revealed]);

  const scratch = useCallback((x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const cx = (x - rect.left) * 2;
    const cy = (y - rect.top) * 2;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(cx, cy, 40, 0, Math.PI * 2);
    ctx.fill();

    scratchedRef.current += 1;
    if (scratchedRef.current > 30) {
      setRevealed(true);
    }
  }, [revealed]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (scratching) scratch(e.clientX, e.clientY);
  }, [scratching, scratch]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    scratch(e.touches[0].clientX, e.touches[0].clientY);
  }, [scratch]);

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden border border-border shadow-md bg-card min-h-[120px]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Hidden message */}
      <div className="absolute inset-0 flex items-center justify-center p-5 text-center">
        <motion.p
          className="font-body text-foreground text-lg"
          initial={revealed ? { opacity: 0, scale: 0.8 } : {}}
          animate={revealed ? { opacity: 1, scale: 1 } : {}}
        >
          {revealed ? message : message}
        </motion.p>
      </div>

      {/* Scratch overlay canvas */}
      {!revealed && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-pointer z-10"
          onMouseDown={() => setScratching(true)}
          onMouseUp={() => setScratching(false)}
          onMouseLeave={() => setScratching(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setScratching(true)}
          onTouchEnd={() => setScratching(false)}
          onTouchMove={handleTouchMove}
        />
      )}

      {/* Reveal animation */}
      {revealed && (
        <motion.div
          className="absolute top-2 right-2 text-2xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          {emojis[index % emojis.length]}
        </motion.div>
      )}
    </motion.div>
  );
};

export default ScratchCard;
