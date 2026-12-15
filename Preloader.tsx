import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Preloader({ onDone }: { onDone: () => void }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setExit(true);
      setTimeout(() => {
        onDone();
        document.body.style.overflow = "";
      }, 900);
    }, 2400);

    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#060504]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,163,61,0.06),transparent_70%)]" />

          <div className="relative flex flex-col items-center">
            {/* Main Branding */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: smooth }}
                className="font-display text-5xl font-light tracking-tight text-bone sm:text-7xl lg:text-8xl"
              >
                ABHYNEX <span className="text-ember glow-ember italic">NIKI</span>
              </motion.h1>
            </div>

            {/* Sub-branding / Version */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.6, duration: 1.2, ease: smooth }}
              className="mt-6 flex flex-col items-center"
            >
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-ember/40 to-transparent md:w-48" />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-5 font-mono text-[10px] uppercase tracking-[0.6em] text-sand/60"
              >
                Voice Assistant · v1.3
              </motion.p>
            </motion.div>
          </div>

          {/* minimalist footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 font-mono text-[9px] uppercase tracking-[0.4em] text-faint"
          >
            Powered by Artificial Intelligence
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
