import { motion } from "framer-motion";
import { BatteryFull, Mic, Plus, Signal, Wifi } from "lucide-react";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const waves = Array.from({ length: 32 });

export function NikiPhone() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 1, ease }}
      className="relative mx-auto w-[280px] sm:w-[310px]"
    >
      {/* glow */}
      <div className="absolute -inset-12 rounded-full bg-ember/12 blur-[90px]" aria-hidden />

      {/* device frame */}
      <div className="relative rounded-[44px] border border-line/60 bg-[#030302] p-2.5 shadow-[0_40px_100px_-20px_rgba(232,163,61,0.22)]">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-b from-[#0e0c08] via-[#0a0907] to-[#070604]">

          {/* punch hole */}
          <div className="absolute left-1/2 top-3 z-20 h-4 w-4 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />

          {/* status bar */}
          <div className="relative z-10 flex items-center justify-between px-6 pt-4 text-[9px] text-bone/70">
            <span className="font-mono">9:41</span>
            <span className="flex items-center gap-1.5">
              <Signal className="h-2.5 w-2.5" />
              <Wifi className="h-2.5 w-2.5" />
              <BatteryFull className="h-3 w-3" />
            </span>
          </div>

          {/* app header */}
          <div className="mt-3 flex items-center justify-between px-6">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.35em] text-faint">Abhynex</p>
              <p className="font-display text-base text-bone">
                Niki <span className="text-ember font-medium">v1.3</span>
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-ember/30 bg-ember/5 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-ember">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember shadow-[0_0_6px_rgba(232,163,61,0.8)]" />
              Live
            </span>
          </div>

          {/* orb */}
          <div className="relative mt-6 flex h-40 items-center justify-center">
            <div className="spin-slow absolute h-36 w-36 rounded-full border border-dashed border-ember/20" />
            <div className="spin-ccw absolute h-28 w-28 rounded-full border border-ember/10" />
            <div className="orb-pulse absolute h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_28%,#f5d280,#e8a33d_40%,#8b5a1a_75%,#3d2508)] shadow-[0_0_40px_rgba(232,163,61,0.35)]" />
            <div className="absolute h-24 w-24 rounded-full bg-ember/30 blur-2xl" aria-hidden />
            <span className="relative z-10 font-marathi text-base text-ink/80">नमस्कार</span>
          </div>

          {/* waveform */}
          <div className="mt-1 flex h-8 items-center justify-center gap-[2px] px-6">
            {waves.map((_, i) => (
              <span
                key={i}
                className="wave-bar h-full w-[2px] rounded-full bg-ember/70"
                style={{
                  animationDelay: `${i * 0.06}s`,
                  opacity: 0.3 + (i % 6) * 0.11,
                }}
              />
            ))}
          </div>

          {/* conversation */}
          <div className="mt-3 space-y-2.5 px-4">
            <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-ember px-3.5 py-2 text-[11px] leading-snug text-ink">
              नमस्कार Niki, आज दिन कसे जाईल?
            </div>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-ash/60 px-3.5 py-2 text-[11px] leading-snug text-bone/90">
              Your Daily 5 is ready — viva on "The Ocean of Thoughts" is at 6 PM.
            </div>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-ash/60 px-3.5 py-2 text-[11px] leading-snug text-bone/90">
              ¿Quieres el resumen del capítulo 3? <span className="text-ember">✦</span>
            </div>
          </div>

          {/* quick actions */}
          <div className="mt-4 flex gap-1.5 px-4">
            {["Voice call", "Study", "Create"].map((a) => (
              <span
                key={a}
                className="flex-1 rounded-full border border-line/60 py-1.5 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-sand transition-colors duration-300 hover:border-ember/40 hover:text-ember"
              >
                {a}
              </span>
            ))}
          </div>

          {/* input bar */}
          <div className="mx-4 mb-5 mt-4 flex items-center justify-between rounded-full border border-line/50 bg-black/40 px-4 py-2.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">Say "Niki"…</span>
            <span className="flex items-center gap-2.5 text-ember">
              <Plus className="h-3.5 w-3.5" />
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ember text-ink shadow-[0_0_10px_rgba(232,163,61,0.5)]">
                <Mic className="h-3 w-3" />
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="float-soft absolute -left-6 top-20 hidden rounded-full border border-line bg-ink/90 px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.22em] text-sand shadow-lg backdrop-blur-md md:block">
        मराठी · हिंदी · English
      </div>
      <div
        className="float-soft absolute -right-4 bottom-28 hidden rounded-full border border-ember/30 bg-ink/90 px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.22em] text-ember shadow-lg backdrop-blur-md md:block"
        style={{ animationDelay: "1.4s" }}
      >
        Touch Guard Active
      </div>
    </motion.div>
  );
}
