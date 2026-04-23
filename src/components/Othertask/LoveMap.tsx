import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X } from "lucide-react";

interface LovePin {
  id: number;
  label: string;
  memory: string;
  x: number;
  y: number;
  emoji: string;
}

interface LoveMapProps {
  pins?: LovePin[];
}

const DEFAULT_PINS: LovePin[] = [
  { id: 1, label: "1.Where we met", memory: "Mamu ki shadi me mujhe ek bahot sweet sa best friend mila (and jabhi mene man bana liya ki isse to me kabhi nhi choru ga but sadly ham bichad gay 🥺)", x: 1, y: 70, emoji: "🤝" },
  { id: 2, label: "2.Second meet", memory: "Dhuliya me kuch unexpected hua suddenly mere bachpan ka dost mujhe mil gaya after 15 years 🥳", x: 5, y: 50, emoji: "💕" },
  { id: 3, label: "3.Where we engage", memory: "After a lot of conversation we are in love or mene vahi bachpan ke dost ko mera life patner banane ka socha and we got engage ", x: 7, y: 30, emoji: "💕" },
  { id: 4, label: "4.First Chai", memory: "After that i miss her so much and then ham mile saima ki shadi me jaha hamne pehli bar sath beth ke chai pi after engagement", x: 40, y: 20, emoji: "☕" },
  { id: 5, label: "5.First Walk", memory: "Taj bagh dargah pe vo hath pakad ke chalna Uff ", x: 40, y: 40, emoji: "☕" },
  { id: 6, label: "10.Upcoming meet", memory: "We have decided to spend our lives together and begin a new chapter with marriage. And we’ve made a beautiful promise to each other — that our next destination together will be Umrah. InshaAllah,", x: 55, y: 66, emoji: "🌟" },
  { id: 7, label: "6.First kiss", memory: "After nagpur meeting i miss her so much then we meet in movie hall and i test her lips accidentally 🤭", x: 40, y: 60, emoji: "💋" },
  { id: 8, label: "7.Our secret spot", memory: "Long distance relationship is to hard then we meet in secret spot and......🤫", x: 30, y: 80, emoji: "🤫" },
  { id: 9, label: "8.Birthday gift 🎁", memory: "You have 2 choice | Arrange a meeting in personal or Jese bhi tm chaho | you can demand material thing", x: 55, y: 50, emoji: "🤤" },
  { id: 10, label: "9.🎁", memory: "Har chiz bata du 😒😒😏", x: 60, y: 30, emoji: "🎁" },
];


const LoveMap = ({ pins = DEFAULT_PINS }: LoveMapProps) => {
  const [selected, setSelected] = useState<LovePin | null>(null);
  
  return (
    <div className="relative mt-4 w-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl">
      {/* Map background pattern */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute border border-border rounded-full"
            style={{
              width: `${(i + 1) * 12}%`,
              height: `${(i + 1) * 12}%`,
              left: `${50 - (i + 1) * 6}%`,
              top: `${50 - (i + 1) * 6}%`,
            }}
          />
        ))}
      </div>

      <h2 className="font-romantic text-2xl text-foreground text-center pt-4 relative z-10">
        Our Love Map
      </h2>

      {/* Pins */}
      {pins.map((pin) => (
        <motion.div
          key={pin.id}
          className="absolute z-10 cursor-pointer flex flex-col items-center"
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setSelected(pin)}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: pin.id * 0.3 }}
          >
            <MapPin className="w-8 h-8 text-primary drop-shadow-lg" fill="hsl(var(--primary))" />
          </motion.div>
          <span className="text-xs font-body text-foreground bg-popover/80 px-2 py-0.5 rounded-full mt-1 whitespace-nowrap shadow-sm">
            {pin.label}
          </span>
        </motion.div>
      ))}

      {/* Memory popup */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-popover/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-xs text-center border border-border"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </button>
              <div className="text-4xl mb-3">{selected.emoji}</div>
              <h3 className="font-romantic text-xl text-foreground mb-2">
                📍 {selected.label}
              </h3>
              <p className="text-muted-foreground font-body text-sm italic">
                "{selected.memory}"
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoveMap;
