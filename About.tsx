import { motion } from "framer-motion";
import { Code2, BookOpen, Languages } from "lucide-react";
import { aboutCards } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { Reveal, RevealLine } from "./ui/Reveal";

const icons = [Code2, BookOpen, Languages];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      {/* side glow */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[60vh] w-[35vw] rounded-full bg-ember/[0.055] blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[40vh] w-[30vw] rounded-full bg-flame/[0.04] blur-[110px]" />

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="01"
          eyebrow="About me"
          title={
            <>
              Code in one hand,
              <br />
              <em className="italic text-ember glow-ember">a pen</em> in the other.
            </>
          }
          note="Turning creative ideas into practical apps and quiet thoughts into books that make readers pause."
        />

        {/* large statement */}
        <Reveal>
          <p className="max-w-4xl font-display text-[1.65rem] leading-[1.3] font-light text-bone/90 md:text-[2.4rem]">
            <RevealLine>A self‑motivated builder from Solapur — a Mechanical Engineering</RevealLine>
            <RevealLine delay={0.08}>student who fell in love with{" "}
              <span className="italic text-ember drop-shadow-[0_0_20px_rgba(232,163,61,0.4)]">Android</span>,
            </RevealLine>
            <RevealLine delay={0.16}>
              <span className="italic text-ember drop-shadow-[0_0_20px_rgba(232,163,61,0.4)]">Python</span>{" "}
              and artificial intelligence,
            </RevealLine>
            <RevealLine delay={0.24}>
              and who writes about the{" "}
              <span className="italic text-ember drop-shadow-[0_0_20px_rgba(232,163,61,0.4)]">inner world</span>.
            </RevealLine>
          </p>
        </Reveal>

        {/* cards */}
        <div className="mt-20 grid gap-5 md:mt-28 md:grid-cols-3">
          {aboutCards.map((card, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={card.id} delay={i * 0.1} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-coal/60 p-8 backdrop-blur-sm transition-all duration-500 hover:border-ember/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(232,163,61,0.08)] md:p-10"
                >
                  {/* inner top glow on hover */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ember/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:from-ember/[0.06] group-hover:opacity-100" />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-ember">{card.id}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-ink/50 transition-all duration-500 group-hover:border-ember/40 group-hover:bg-ember/10">
                      <Icon className="h-4 w-4 text-faint transition-colors duration-500 group-hover:text-ember" />
                    </span>
                  </div>

                  <h3 className="mt-9 font-display text-3xl font-light text-bone">{card.title}</h3>
                  <p className="mt-5 flex-1 text-[13.5px] leading-[1.8] text-sand">{card.body}</p>

                  <div className="mt-9 flex flex-wrap gap-2">
                    {card.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line/80 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint transition-all duration-300 group-hover:border-ember/30 group-hover:text-sand"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* bottom line sweep */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-ember to-flame transition-all duration-700 group-hover:w-full" />
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
