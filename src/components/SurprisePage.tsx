import React, { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import FloatingHearts from "@/components/FloatingHearts";
import StarField from "@/components/StarField";
import ScratchCard from "@/components/ScratchCard";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery4 from "@/assets/gallery4.jpg";
import gallery5 from "@/assets/gallery5.jpg";
import gallery6 from "@/assets/gallery6.jpg";
import SecretHiddenMessages from "./Othertask/SecretHiddenMessages";

/* ─── Section wrapper ─── */
const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({
  children,
  className = "",
  id,
}) => (
  <motion.section
    id={id}
    className={`relative min-h-screen flex flex-col items-center justify-center px-6 py-20 ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 1 }}
  >
    {children}
  </motion.section>
);

/* ─── Intro ─── */
const IntroSection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <StarField />
    <motion.div
      className="text-7xl mb-8 animate-pulse-glow"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", duration: 1.5 }}
    >
      💖
    </motion.div>
    <motion.h1
      className="font-display text-3xl md:text-5xl font-bold text-center text-gradient-romantic glow-text max-w-2xl leading-tight"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 1.2 }}
    >
      Today is not just another day…
    </motion.h1>
    <motion.p
      className="font-body text-lg md:text-xl text-muted-foreground text-center max-w-lg mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
    >
      It's the day the world received the most beautiful person in my life ✨
    </motion.p>
    <motion.div
      className="mt-12 animate-bounce text-2xl text-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5 }}
    >
      ↓
    </motion.div>
  </Section>
);

/* ─── Birthday ─── */
const BirthdaySection: React.FC = () => {
  const lines = [
    "7 years. Seven whole years.",
    "When I actually sit and think about it — damn. So many fights, so many late night talks, so many moments where everything felt like it was falling apart, and somehow we always found our way back to each other.",
    "This year wasn't easy. You know that better than anyone. But even through all the ups and downs, you never let go. And neither did I. That means everything to me.",
    "I don't have some perfect speech ready. I just know that when I look at you, I feel like the luckiest person alive. Your smile literally fixes me. Your eyes, your laugh, the way you get all protective over me, the way you love me even when I'm being impossible — I notice all of it. Every single thing.",
    "I'm not going to pretend I always get it right. But loving you? That's the one thing I've never had to try hard at. It just happens, every single day, without fail.",
    "Seven birthdays. And honestly, I'd do all seven again — every argument, every tear, every beautiful moment — just to end up exactly here. With you..",
    "You deserve so much. I hope this year gives you everything.",
    "I love you. More than I'll ever properly say.",
    "Happy Birthday, my one and only 💕"
  ];

  return (
    <Section className="bg-romantic-gradient">
      <motion.h2
        className="font-display text-4xl md:text-6xl font-bold text-gradient-romantic glow-text text-center mb-12"
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 1 }}
      >
        Happy Birthday My Love ❤️
      </motion.h2>
      <div className="max-w-xl space-y-6">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            className="font-body text-lg md:text-xl text-foreground/90 text-center"
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.8 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </Section>
  );
};

/* ─── Photo Grid Gallery ─── */
const galleryItems = [
  { src: gallery1, caption: "Our first memory 💕" },
  { src: gallery2, caption: "The day I knew you were special ✨" },
  { src: gallery3, caption: "My favorite moments 🌹" },
  { src: gallery4, caption: "Adventures together 💖" },
  { src: gallery5, caption: "My forever person 🥰" },
  { src: gallery6, caption: "Our love story 💫" },
];

const PhotoSection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-gradient-gold text-center mb-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      Our Memories 📸
    </motion.h2>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl w-full">
      {galleryItems.map((item, i) => (
        <motion.div
          key={i}
          className="group relative overflow-hidden rounded-2xl border border-border shadow-md bg-card"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, type: "spring" }}
          whileHover={{ scale: 1.05, y: -5 }}
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={item.src}
              alt={item.caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
            <p className="font-display text-sm text-primary-foreground italic">{item.caption}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
);

/* ─── Love Notes (Scratch Cards) ─── */
const loveNotes = [
  "You walked into my life like a quiet miracle…and somehow made everything feel right.",
  "I don’t just love you for who you are,but for how you make my world feel when you’re in it.",
  "If I had one wish today,it would be to give you the happiness you’ve given me every day.",
  "You’re not just my girlfriend,you’re the reason my ordinary days feel special.",
  "Every moment with you feels like a memory I never want to forget.Happy Birthday to the best part of my life. 🙏",
  "I didn’t believe in perfect timing until you came into my life.Now everything makes sense. 🌸",
  "Your smile fixes things you never even broke in me.That’s how powerful you are. 💞",
  "Out of all the places I could be,I’d still choose to be right next to you.✨",
  "You’re the calm in my chaos,and the happiness I didn’t know I needed. 💗",
  "Loving you is the easiest thing I’ve ever done,and I’d choose you again in every lifetime. 🌹",
];

const LoveNotesSection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-gradient-romantic text-center mb-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      Love Notes <span className="text-white">💌</span>
    </motion.h2>
    <p className="text-sm text-muted-foreground mb-10 font-body">Scratch each card to reveal ❤️</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full">
      {loveNotes.map((note, i) => (
        <ScratchCard key={i} message={note} index={i} />
      ))}

    </div>
  </Section>
);

/* ─── Funny Section ─── */
const funnyThings = [
  { text: "Your smile", emoji: "😊" },
  { text: "Your attitude", emoji: "💅" },
  { text: "Your beautiful Personality", emoji: "😍" },
  { text: "Your madness", emoji: "🤪" },
  { text: "Your Understanding", emoji: "😌" },
  { text: "Your Support", emoji: "🛡️" },
  { text: "Your ability to steal my heart", emoji: "💘" },
  { text: "The way you laugh at your own jokes", emoji: "😂" },
];

const FunnySection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-gradient-gold text-center mb-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      Things I Love About You <span className="text-white">🥰</span>
    </motion.h2>
    <div className="max-w-md w-full space-y-3">
      {funnyThings.map((item, i) => (
        <motion.div
          key={i}
          className="bg-card backdrop-blur-sm border border-border rounded-xl px-5 py-4 flex items-center gap-4 shadow-sm"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, type: "spring" }}
          whileHover={{ scale: 1.03, x: 10 }}
        >
          <span className="text-2xl">{item.emoji}</span>
          <span className="font-body text-foreground/90 text-lg">{item.text}</span>
        </motion.div>
      ))}
      <SecretHiddenMessages />
    </div>
  </Section>
);

/* ─── Proposal ─── */
const PLEASE_GIF = "/tenor.gif";

const ProposalSection: React.FC = () => {
  const [noMessages] = useState([
    "Please don't say no 🥺",
    "Think again 😭",
    "Are you sure? 😢",
    "I'll be sad forever 💔",
    "Whyyyyyy ???? think again 😧",
    "Dekho yr ladai to hoti rehti hai esa nhi karte ☹️",
    "Arre man bhi jao ab 🥺",
    "Soch lo ,travel tech ka malik hu mr.CEO☠️",
    "yess bolo fata fat 😒",
    "Arre please yr ab nhi karu ga ladai 😘",
    "Ooyyyyy yess kro fata fat varna batau",
    "Acha accha sorry baby ab nhi kru ga gussa sorry",
    "Babyyyy soooorrryyy naaaaa",
    "One more chance? 🙏",
  ]);
  const [gif] = useState([
    "/gif/tenor (6).gif",
    "/gif/please-please-don't-go.gif",
    "/gif/please-begging.gif",
    "/gif/tenor (4).gif",
    "/gif/couple-forgive-me.gif",
    "/gif/dudu-crying-texting.gif",
    "/gif/please-begging.gif",
    "/gif/lovemode-cute.gif",
    "/gif/tenor (3).gif",
    "/gif/tenor (2).gif",
    "/gif/tenor (5).gif",
    "/gif/tenor (1).gif",
    "/gif/crying.gif",
    "/gif/tenor.gif",
  ]);
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const yesSizeMultiplier = 1 + noCount * 0.15;

  const dodgeNo = useCallback(() => {
    const x = (Math.random() - 0.5) * 200;
    const y = (Math.random() - 0.5) * 150;
    setNoPos({ x, y });
    setNoCount((c) => c + 1);
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
    const duration = 4000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#e84393", "#fd79a8", "#ffeaa7", "#fab1a0"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#e84393", "#fd79a8", "#ffeaa7", "#fab1a0"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <div className="bg-romantic-gradient relative min-h-screen flex flex-col items-center justify-center  bg-romantic-gradient">
      <div className="absolute inset-0 bg-glow-rose rounded-full blur-3xl opacity-10 pointer-events-none" />
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="proposal"
            className="relative z-10 text-center max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-7xl mb-8"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💍
            </motion.div>
            {/* <p className="font-body text-lg text-muted-foreground mb-8">
              "I want to spend every tomorrow with you. Every sunrise, every sunset, every crazy moment. Forever."
            </p> */}
            {/* <p className="font-body text-lg text-muted-foreground mb-8">
              "Mujhe Mehsoos hota hai ke muj se Yaqeenan aik <span className="text-orange-600 font-bold">Jasarat</span>  ho gai 🥺👉👈 hai tumhe koi shikayat to na hogi ? mujhe tumse <span className="text-orange-600 font-bold">Mohabbat hogai hai</span>"
            </p> */}
            <motion.h2
              className="font-display text-4xl md:text-6xl font-bold text-gradient-romantic glow-text mb-6"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring" }}
            >
              <img
                src="/gif/proposal.gif"
                alt="Please say yes"
                className="w-40 h-40 mx-auto rounded-2xl object-cover shadow-md border border-border mb-3"
              />
              Will You Marry Me?
            </motion.h2>


            {/* Please GIF on NO click */}
            {noCount > 0 && (
              <motion.div
                key={noCount}
                className="mb-[70px]"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring" }}
              >
                <img
                  src={gif[Math.min(noCount - 1, gif.length - 1)]}
                  alt="Please say yes"
                  className="w-40 h-40 mx-auto rounded-2xl object-cover shadow-md border border-border mb-3"
                />
                <p className="text-primary font-body text-lg font-semibold">
                  {noMessages[Math.min(noCount - 1, noMessages.length - 1)]}
                </p>
              </motion.div>
            )}

            <div className="flex items-center justify-center gap-6 relative">
              <motion.button
                className="bg-primary text-primary-foreground font-body font-semibold rounded-full px-8 py-4 text-xl shadow-lg"
                style={{
                  transform: `scale(${yesSizeMultiplier})`,
                  // Remove z-0 — let natural stacking apply
                }}
                whileHover={{ scale: yesSizeMultiplier * 1.1 }}
                whileTap={{ scale: yesSizeMultiplier * 0.95 }}
                onClick={handleYes}
              >
                YES ❤️
              </motion.button>

              <motion.button
                className="bg-muted text-muted-foreground font-body font-semibold rounded-full px-8 py-4 text-xl relative z-50"
                // ^^^ z-50 ensures NO is always visually AND interactively on top
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300 }}
                onMouseEnter={dodgeNo}
                onTouchStart={(e) => {
                  e.stopPropagation(); // stop touch from falling through to YES
                  dodgeNo();
                }}
                onClick={(e) => {
                  e.stopPropagation(); // stop click from bubbling to YES
                  dodgeNo();
                }}
              >
                NO 💔
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            className="relative z-10 text-center max-w-lg"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 1 }}
          >
            <FloatingHearts count={30} />
            <motion.div className="text-8xl mb-6" animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 0.5, repeat: 5 }}>
              🎉
            </motion.div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient-romantic glow-text mb-6">
              You Just Made Me The Happiest Person Alive!
            </h2>
            <p className="font-body text-xl text-foreground/80">
              I promise to love you, cherish you, and steal your fries forever 💕
            </p>
           
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

/* ─── Shayari ─── */
const shayaris = [
  "On this day, the world got a little luckier,because it got you.🌹",
  "And somehow, I got even luckier…because I got to call you mine.✨",
  "You walked into my life quietly,but changed everything so deeply,that now I can’t imagine a single day without you. 💫",
  "Your smile feels like home,your voice feels like peace,and your presence… feels like everything is exactly where it should be. 🥰",
  "I don’t just wish you happiness today,I wish you a life full of moments that make your heart feel the way you make mine feel, every single day. 💖",
  'Happy Birthday, my love ❤️'
];

const ShayariSection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-gradient-gold text-center mb-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      From My Heart 🌹
    </motion.h2>
    <div className="max-w-xl space-y-8">
      {shayaris.map((s, i) => (
        <motion.p
          key={i}
          className="font-display text-xl md:text-2xl text-foreground/90 text-center italic leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.8 }}
        >
          "{s}"
        </motion.p>
      ))}
    </div>
  </Section>
);

/* ─── Final ─── */
const FinalSection: React.FC = () => (
  <Section className="bg-romantic-gradient">
    <motion.div
      className="text-7xl mb-8 animate-pulse-glow"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring" }}
    >
      ❤️
    </motion.div>
    <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-gradient-romantic glow-text text-center mb-8 max-w-xl"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
    >
      My Life Changed The Day You Came Into It Rose
    </motion.h2>
    <motion.p
      className="font-body text-lg md:text-xl text-foreground/80 text-center max-w-lg"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6 }}
    >
      And I want every future moment to be with you. Through every season, every challenge, every joy.
      You are my today, my tomorrow, my forever. 💕
    </motion.p>
    <motion.p
      className="font-body text-muted-foreground text-sm mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1 }}
    >
      Made with all my ❤️ just for you Rose
    </motion.p>
  </Section>
);

/* ─── Main Page ─── */
const SurprisePage: React.FC = () => (
  <div className="bg-background">
    <FloatingHearts count={12} />
    <IntroSection />
    <BirthdaySection />
    <LoveNotesSection />
    <FunnySection />
    <ProposalSection />
    <ShayariSection />
    <FinalSection />
  </div>
);

export default SurprisePage;
