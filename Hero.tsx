import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Zap } from "lucide-react";
import { stats, tools } from "../data/content";
import { Marquee } from "./ui/Marquee";
import { RevealLine } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { NikiCommandDeck } from "./NikiCommandDeck";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg   = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yText  = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const bgWordOpacity = useTransform(scrollYProgress, [0, 0.65], [0.12, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden">

      {/* ── deep ambient glows ── */}
      <div className="pointer-events-none absolute -top-32 right-[-8%] h-[65vh] w-[55vw] rounded-full bg-ember/[0.065] blur-[140px]" />
      <div className="pointer-events-none absolute top-[30%] left-[-12%] h-[50vh] w-[45vw] rounded-full bg-flame/[0.045] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-[20%] h-[30vh] w-[30vw] rounded-full bg-gold/[0.035] blur-[100px]" />

      {/* ── big Devanagari backdrop ── */}
      <motion.span
        aria-hidden
        style={{ opacity: bgWordOpacity, y: yText }}
        className="text-stroke pointer-events-none absolute -right-8 top-16 select-none font-marathi text-[28vw] leading-none md:top-6"
      >
        विचार
      </motion.span>

      {/* ── top horizontal rule ── */}
      <div className="absolute top-[88px] inset-x-0 h-px bg-gradient-to-r from-transparent via-ember/20 to-transparent" />

      <div className="mx-auto max-w-[1500px] px-5 pt-36 md:px-10 md:pt-44">

        {/* meta row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.38em] text-sand md:text-[10px]"
        >
          <span className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-ember" /> Solapur · India
          </span>
          <span className="h-px w-6 bg-line" />
          <span>Developer & Independent Author</span>
          <span className="hidden h-px w-6 bg-line md:block" />
          <span className="hidden md:flex items-center gap-2">
            <Zap className="h-3 w-3 text-ember" /> ABHYNEX · Est. 2026
          </span>
        </motion.div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-6 xl:gap-10">

          {/* ── Headline ── */}
          <motion.div style={{ y: yText }} className="relative z-10">
            <h1 className="font-display text-[13vw] leading-[0.95] font-light tracking-[-0.025em] text-bone sm:text-[10.5vw] lg:text-[6.2rem] xl:text-[7.4rem] 2xl:text-[8.5rem]">
              <RevealLine delay={0.3}>I build apps</RevealLine>
              <RevealLine delay={0.45}>
                that{" "}
                <em className="font-display italic text-ember drop-shadow-[0_0_40px_rgba(232,163,61,0.6)] glow-ember">
                  think
                </em>
                ,
              </RevealLine>
              <RevealLine delay={0.6}>&amp; write books about</RevealLine>
              <RevealLine delay={0.75}>
                how we{" "}
                <em className="font-display italic text-stroke-ember">think</em>
                .
              </RevealLine>
            </h1>

            {/* descriptor */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease }}
              className="mt-9 max-w-lg text-[15px] leading-[1.75] text-sand md:text-[16px]"
            >
              Android &amp; AI developer using{" "}
              <span className="text-bone font-medium">Kotlin</span> and{" "}
              <span className="text-bone font-medium">Python</span>, and creator of{" "}
              <span className="text-ember font-medium">ABHYNEX NIKI</span> — a voice assistant
              that speaks Marathi, Hindi and English. Author of three books on thoughts, truth
              and self‑discovery.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease }}
              className="mt-11 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#software"
                  className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-ember px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(232,163,61,0.5),0_0_60px_rgba(232,163,61,0.2)]"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Explore my work
                    <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
                  </span>
                  {/* shimmer sweep */}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#books"
                  className="group flex items-center gap-3 rounded-full border border-line bg-transparent px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-bone transition-all duration-400 hover:border-ember/70 hover:shadow-[inset_0_0_28px_rgba(232,163,61,0.1),0_0_20px_rgba(232,163,61,0.15)]"
                >
                  Read my books
                </a>
              </Magnetic>
            </motion.div>

            {/* social proof row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {["#e8a33d", "#f5c842", "#d9622f"].map((c, i) => (
                  <div
                    key={i}
                    style={{ background: c }}
                    className="h-7 w-7 rounded-full border-2 border-ink shadow-lg"
                  />
                ))}
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-faint">
                3 books · 12 certs · 5 languages
              </p>
            </motion.div>

            <NikiCommandDeck />
          </motion.div>

          {/* ── Visual card ── */}
          <motion.div
            initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.8, ease }}
            className="relative z-10 mx-auto w-full max-w-[340px] lg:mt-2"
          >
            <div className="float-y relative">
              {/* glow halo */}
              <div className="absolute -inset-6 rounded-3xl bg-ember/10 blur-2xl" />
              {/* spinning border rings */}
              <div className="spin-cw  absolute -inset-3 rounded-3xl border border-dashed border-ember/25" aria-hidden />
              <div className="spin-ccw absolute -inset-6 rounded-3xl border border-ember/10" aria-hidden />

              {/* card */}
              <div className="relative overflow-hidden rounded-3xl border border-line/60 bg-coal/80 shadow-[0_32px_80px_rgba(0,0,0,0.75)] backdrop-blur-sm">
                <motion.img
                  style={{ y: yImg }}
                  src="/images/portrait.jpg"
                  alt="Abstract — glowing laptop and book pages in the dark"
                  className="aspect-[3/4] w-full scale-110 object-cover"
                />

                {/* gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

                {/* inner bottom bar */}
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="font-marathi text-2xl text-ember leading-none">अभिषेक</span>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.35em] text-bone/70">
                        Chendake
                      </p>
                    </div>
                    <span className="rounded-full border border-ember/40 bg-ink/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.25em] text-ember backdrop-blur-sm">
                      Abhynex
                    </span>
                  </div>
                </div>
              </div>

              {/* floating chips */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -right-4 top-16 rounded-2xl border border-line bg-ink/90 px-4 py-3 shadow-xl backdrop-blur-md"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-ember">NIKI v1.3</p>
                <p className="mt-1 text-xs text-bone/80">AI Voice · 3 langs</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 }}
                className="absolute -left-4 bottom-28 rounded-2xl border border-line bg-ink/90 px-4 py-3 shadow-xl backdrop-blur-md"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-ember">3 Books</p>
                <p className="mt-1 text-xs text-bone/80">Published 2026</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="mt-20 grid grid-cols-2 overflow-hidden border border-line md:mt-28 md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`group relative flex flex-col gap-3 overflow-hidden px-7 py-9 transition-colors duration-500 hover:bg-coal
                ${i % 2 === 0 ? "border-r border-line" : ""}
                ${i < 2 ? "border-b border-line md:border-b-0" : ""}
                md:border-r md:last:border-r-0`}
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute inset-0 bg-ember/0 transition-all duration-500 group-hover:bg-ember/[0.03]" />
              <span className="font-display text-5xl font-light text-bone transition-all duration-500 group-hover:text-ember group-hover:drop-shadow-[0_0_20px_rgba(232,163,61,0.4)] md:text-6xl">
                {s.value}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-faint">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Tools marquee ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="mt-6 overflow-hidden border-y border-line py-5 md:mt-10"
      >
        <Marquee>
          {tools.map((t) => (
            <span key={t} className="mx-7 flex items-center gap-7 font-mono text-[10px] uppercase tracking-[0.35em] text-sand">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-ember/70" />
            </span>
          ))}
        </Marquee>
      </motion.div>

      {/* second marquee row reversed */}
      <div className="overflow-hidden border-b border-line py-4">
        <div className="animate-marquee-rev flex w-max items-center">
          {[...tools, ...tools].map((t, i) => (
            <span key={i} className="mx-7 flex items-center gap-7 font-mono text-[8px] uppercase tracking-[0.4em] text-faint/50">
              {t}
              <span className="h-1 w-1 rounded-full bg-faint/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
