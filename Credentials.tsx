import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { certificates, education, languageLevels } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { Reveal } from "./ui/Reveal";

export function Credentials() {
  const msCount = certificates.filter((c) => c.issuer === "Microsoft Learn").length;
  const claudeCount = certificates.length - msCount;

  return (
    <section id="credentials" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div className="pointer-events-none absolute -left-32 top-[10%] h-[40vh] w-[30vw] rounded-full bg-ember/[0.04] blur-[120px]" />

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="04"
          eyebrow="Learning"
          title={
            <>
              Learning and <em className="italic text-ember glow-ember">credentials</em>.
            </>
          }
          note="Twelve completed courses in AI, Microsoft 365 and cloud from Microsoft Learn and Claude Academy."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-10">
          {/* education + languages */}
          <div>
            <Reveal>
              <h4 className="flex items-center gap-3 font-display text-2xl font-light text-bone">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-ember/10">
                  <GraduationCap className="h-4 w-4 text-ember" />
                </span>
                Education
              </h4>
            </Reveal>
            <div className="mt-7 border-t border-line">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.08}>
                  <div className="group flex items-start justify-between gap-6 border-b border-line py-6 transition-colors duration-300 hover:bg-coal/30">
                    <div className="pl-2">
                      <h5 className="font-display text-lg font-light text-bone md:text-xl">{e.title}</h5>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-sand">{e.place}</p>
                    </div>
                    {e.current && (
                      <span className="mt-1 shrink-0 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.24em] text-ember">
                        Current
                      </span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h4 className="mt-14 flex items-center gap-3 font-display text-2xl font-light text-bone">
                <span className="font-marathi text-xl text-ember">भाषा</span> Five languages
              </h4>
            </Reveal>
            <div className="mt-7 space-y-5">
              {languageLevels.map((l, i) => (
                <Reveal key={l.name} delay={i * 0.06}>
                  <div className="group">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[13px] text-bone">{l.name}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">{l.level}</span>
                    </div>
                    <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-line">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-ember to-gold"
                        style={{ willChange: "width" }}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* certificates */}
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h4 className="flex items-center gap-3 font-display text-2xl font-light text-bone">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-ember/10">
                    <Award className="h-4 w-4 text-ember" />
                  </span>
                  Certificates
                </h4>
                <div className="flex gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
                  <span className="rounded-full border border-line px-3 py-1.5 text-sand">
                    Microsoft <span className="text-ember">{msCount}</span>
                  </span>
                  <span className="rounded-full border border-line px-3 py-1.5 text-sand">
                    Claude <span className="text-ember">{claudeCount}</span>
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {certificates.map((c, i) => (
                <Reveal key={c.name} delay={(i % 2) * 0.06} className="h-full">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.3 }}
                    className="group h-full overflow-hidden rounded-2xl border border-line bg-coal/40 p-5 backdrop-blur-sm transition-all duration-500 hover:border-ember/25 hover:shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-line transition-colors duration-500 group-hover:bg-ember group-hover:shadow-[0_0_6px_rgba(232,163,61,0.8)]" />
                    </div>
                    <p className="mt-3.5 text-[13px] leading-snug text-bone/90">{c.name}</p>
                    <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.24em] text-faint transition-colors duration-500 group-hover:text-ember/70">
                      {c.issuer}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
