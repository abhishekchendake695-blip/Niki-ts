import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, Sparkles, Shield, BookOpenCheck } from "lucide-react";

const commands = [
  {
    icon: Mic,
    label: "Voice Call",
    line: 'Say “Niki” to start hands‑free conversation',
    status: "Listening",
  },
  {
    icon: BookOpenCheck,
    label: "Study Space",
    line: "Generate viva, slides, quizzes and smart revision plans",
    status: "Ready",
  },
  {
    icon: Sparkles,
    label: "Create",
    line: "Write files, build websites and generate research output",
    status: "Active",
  },
  {
    icon: Shield,
    label: "Safety",
    line: "Touch Guard, safe word SOS and quick emergency response",
    status: "Protected",
  },
];

export function NikiCommandDeck() {
  const items = useMemo(() => commands, []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const current = items[index];
  const Icon = current.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-10 max-w-md overflow-hidden rounded-3xl border border-line bg-coal/55 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/45 to-transparent" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-ember/10 blur-3xl" />

      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.32em] text-ember">Abhynex NIKI Core</p>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-faint">Live command deck</p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-ember/25 bg-ember/5 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.22em] text-ember">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember shadow-[0_0_6px_rgba(232,163,61,0.9)]" />
          system online
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-black/20 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-ember/25 bg-ember/10 text-ember">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-xl font-light text-bone">{current.label}</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-faint">{current.status}</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-sand">{current.line}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {items.map((item, i) => (
          <span
            key={item.label}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === index ? "w-10 bg-ember shadow-[0_0_8px_rgba(232,163,61,0.55)]" : "w-4 bg-line"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
