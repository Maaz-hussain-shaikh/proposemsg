import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Memory {
  title: string;
  note: string;
  image?: string;
}

interface DigitalLoveScrapbookProps {
  memories?: Memory[];
}





const DEFAULT_MEMORIES: Memory[] = [
  { title: "Our First Meet", note: "Ye first impression tha medam ji aap ka ... i love that look you know 😍", image: "/photo/babe4.jpeg" },
  { title: "The moment I fell in love more ", note: "It wasn't sudden — it was a slow, beautiful realization that you were the one. or ye look ki tarif to me kar hi nhi sakta yrr sahi me 🥺", image: "/photo/babe3.jpeg" },
  { title: "Our Sagai", note: "The day that changed everything. yaha sirf mujhe tm dikh rahi thi or esa lag raha tha yahi to meri dream girl hai but after a movement i realize ki yahi to meri girl hai 😅" ,image:"/photo/babe1.jpeg"},
  { title: "Our first trip together", note: "Every road felt magical with you by my side. Let's never stop exploring. (Taj bagh , chai date, babus restro, and nagpur ke streat Momo)", image: "/photo/babe10.jpeg" },
  { title: "first sunlight Photo", note: "One day in Taif, when the first sunlight kisses your face, I just want to look at you and thank Allah for giving me someone so beautiful, so peaceful, so mine.", image: "/photo/babe2.jpeg" },
  { title: "Movie Hall", note: "I don’t even remember the movie we watched that day… all I remember is you sitting next to me, and how that moment felt like the beginning of something beautiful", image: "/photo/babe5.jpeg" },
  { title: "The special Movement", note: "That day in the movie hall, I didn’t just watch a story on screen… I felt the start of ours", image: "/photo/babe6.jpeg" },
  { title: "Our first restaurant date", note: "That quiet restaurant, just the two of us… and in that moment, I knew I’d choose you again and again.", image: "/photo/babe8.jpeg" },
  { title: "unofficial date", note: "It wasn’t even an official date, but somehow it became one of my favorite memories… maybe because of that little secret ", image: "/photo/babe9.jpeg" },

  
];

const DigitalLoveScrapbook = ({ memories = DEFAULT_MEMORIES }: DigitalLoveScrapbookProps) => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    if (page < memories.length - 1) {
      setDirection(1);
      setPage((p) => p + 1);
    }
  };

  const prev = () => {
    if (page > 0) {
      setDirection(-1);
      setPage((p) => p - 1);
    }
  };

  const current = memories[page];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0, rotateY: dir > 0 ? 45 : -45 }),
    center: { x: 0, opacity: 1, rotateY: 0 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, rotateY: dir > 0 ? -45 : 45 }),
  };

  return (
    <div className="w-full mt-4 min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-romantic-blush via-secondary to-romantic-blush shadow-xl p-6 flex flex-col items-center justify-center">
      <h2 className="font-romantic text-2xl text-foreground mb-6">Our Love Scrapbook</h2>

      <div className="relative w-full max-w-sm min-h-[260px] perspective-1000">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="bg-popover rounded-2xl p-2 lg:p-6 shadow-xl border border-border text-center"
          >
            
            {current.image && (
              <div className="w-full h-full rounded-xl mb-4 overflow-hidden bg-muted">
                <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
              </div>
            )}
            {!current.image && (
              <div className="w-full h-24 rounded-xl mb-4 bg-muted flex items-center justify-center">
                <span className="text-muted-foreground font-body text-sm">📸 Add your photo</span>
              </div>
            )}
            <h3 className="font-romantic text-xl text-foreground mb-2">{current.title}</h3>
            <p className="text-muted-foreground font-body text-sm italic leading-relaxed">
              "{current.note}"
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <motion.button
          className="bg-muted text-foreground w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prev}
          disabled={page === 0}
        >
          <ChevronLeft size={20} />
        </motion.button>
        <span className="text-muted-foreground font-body text-sm">
          {page + 1} / {memories.length}
        </span>
        <motion.button
          className="bg-muted text-foreground w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-30"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={next}
          disabled={page === memories.length - 1}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>
      
    </div>
  );
};

export default DigitalLoveScrapbook;
