import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, Globe } from "lucide-react";
import { nikiCapabilities, nikiChips, nikiMeta, otherProjects, tools } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { Reveal } from "./ui/Reveal";
import { NikiPhone } from "./NikiPhone";

export function Software() {
  return (
    <section id="software" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-ember/40 to-transparent" />
      <div className="pointer-events-none absolute -right-32 top-[20%] h-[50vh] w-[35vw] rounded-full bg-ember/[0.04] blur-[130px]" />

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="02"
          eyebrow="Software"
          title={
            <>
              Software I have <em className="italic text-ember glow-ember">built</em>.
            </>
          }
          note="Native Android apps and AI tools, written in Kotlin and Jetpack Compose."
        />

        {/* featured: NIKI */}
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <NikiPhone />

          <div>
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-ember">
                Featured project — Voice assistant
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h3 className="mt-5 font-display text-5xl font-light leading-[1.02] tracking-tight text-bone md:text-7xl">
                {nikiMeta.name}
              </h3>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
                <span>{nikiMeta.version}</span>
                <span className="h-1 w-1 rounded-full bg-ember" />
                <span>{nikiMeta.platform}</span>
                <span className="h-1 w-1 rounded-full bg-ember" />
                <span>{nikiMeta.size}</span>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-sand">
                An AI voice assistant for Android that speaks{" "}
                <span className="text-bone font-medium">Marathi, Hindi and English</span>, built
                independently with Kotlin and Jetpack Compose. Live voice calls, a full study
                space, phone control, file and website creation, and safety features.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-2">
                {nikiChips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line bg-ash/50 px-4 py-2 text-[11px] text-sand transition-all duration-300 hover:border-ember/40 hover:text-bone hover:shadow-[0_0_12px_rgba(232,163,61,0.08)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* capabilities */}
        <div className="mt-24 md:mt-36">
          <Reveal>
            <h4 className="mb-10 flex items-baseline gap-4 font-display text-2xl font-light italic text-sand md:text-3xl">
              What Niki can do
              <span className="hidden h-px flex-1 bg-line md:block" />
            </h4>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {nikiCapabilities.map((cap, i) => (
              <Reveal key={cap.id} delay={(i % 3) * 0.08} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-line bg-coal/50 p-7 backdrop-blur-sm transition-all duration-500 hover:border-ember/25 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)] md:p-8"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] text-ember">{cap.id}</span>
                    <span className="h-px w-6 bg-line transition-all duration-500 group-hover:w-12 group-hover:bg-ember/50" />
                  </div>
                  <h5 className="mt-5 font-display text-xl font-light text-bone">{cap.title}</h5>
                  <ul className="mt-5 space-y-2.5">
                    {cap.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-sand">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ember/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-ember to-flame transition-all duration-700 group-hover:w-full" />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* other projects */}
        <div className="mt-24 md:mt-36">
          <Reveal>
            <h4 className="mb-10 flex items-baseline gap-4 font-display text-2xl font-light italic text-sand md:text-3xl">
              Also in the ABHYNEX family
              <span className="hidden h-px flex-1 bg-line md:block" />
            </h4>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {otherProjects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <motion.a
                  href="#contact"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-coal/50 p-8 backdrop-blur-sm transition-all duration-500 hover:border-ember/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] md:p-10"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember/5 blur-3xl transition-all duration-700 group-hover:bg-ember/10" />
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/50 transition-all duration-500 group-hover:border-ember/40 group-hover:bg-ember/10">
                      {i === 0 ? <Terminal className="h-4 w-4 text-faint group-hover:text-ember transition-colors" /> : <Globe className="h-4 w-4 text-faint group-hover:text-ember transition-colors" />}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-faint transition-all duration-300 group-hover:rotate-45 group-hover:text-ember" />
                  </div>
                  <div className="mt-14">
                    <h5 className="font-display text-3xl font-light text-bone">{p.name}</h5>
                    <p className="mt-3 max-w-md text-[13px] leading-relaxed text-sand">{p.desc}</p>
                    <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.28em] text-ember/70">{p.tag}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-ember to-flame transition-all duration-700 group-hover:w-full" />
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* tools */}
        <Reveal>
          <div className="mt-24 flex flex-wrap gap-2.5 border-t border-line pt-10 md:mt-32">
            <span className="mr-3 font-mono text-[10px] uppercase tracking-[0.35em] text-faint">Tools —</span>
            {tools.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sand transition-all duration-300 hover:border-ember/50 hover:text-ember hover:shadow-[0_0_10px_rgba(232,163,61,0.1)]"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
