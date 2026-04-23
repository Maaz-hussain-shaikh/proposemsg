"use client";
import { useEffect, useState } from "react";

export default function LoveLoop() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();

      const newItem = {
        id,
        left: Math.random() * 100,
        size: Math.random() * 10 + 14,
        duration: Math.random() * 5 + 5,
      };

      setItems((prev) => [...prev, newItem]);

      // remove after animation
      setTimeout(() => {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }, 10000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-lg  mt-4 inset-0 bg-gradient-to-br from-pink-500 via-rose-400 to-red-500 flex items-center justify-center">
      
      {/* Center Text */}
      <h1 className="text-white text-4xl text-center m-2 md:text-6xl font-bold z-10 drop-shadow-lg animate-pulse">
        I Love You mehvish ❤️
      </h1>

      {/* Floating Text */}
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute text-white font-semibold opacity-80"
          style={{
            left: `${item.left}%`,
            bottom: "-20px",
            fontSize: `${item.size}px`,
            animation: `floatUp ${item.duration}s linear forwards`,
          }}
        >
          I Love You mehvi💖
        </span>
      ))}

      {/* Animation */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}