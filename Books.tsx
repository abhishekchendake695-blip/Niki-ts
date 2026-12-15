import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { books, journey } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { Reveal } from "./ui/Reveal";
import { Marquee } from "./ui/Marquee";

export function Books() {
  return (
    <section id="books" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      {/* ambience */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[35%] opacity-[0.12] lg:block" aria-hidden>
        <img
          src="/images/writing.jpg"
          alt=""
          className="h-full w-full object-cover [mask-image:linear-gradient(to_left,black,transparent)]"
          loading="lazy"
        />
      </div>
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[50vh] w-[40vw] rounded-full bg-ember/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="03"
          eyebrow="Authorship"
          title={
            <>
              Three books on the
              <br />
              <em className="font-marathi not-italic text-ember">आंतरिक</em>{" "}
              <em className="italic text-ember glow-ember">world</em>.
            </>
          }
          note="Independent author since July 2026. I write about human thoughts, philosophy, creativity and personal growth."
        />

        <Reveal>
          <p className="max-w-2xl font-display text-xl leading-snug font-light text-bone/90 md:text-2xl">
            Together the books follow one path:{" "}
            <span className="text-ember">think, question, search, discover, grow.</span>
          </p>
        </Reveal>

        {/* books */}
        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-7">
          {books.map((book, i) => (
            <Reveal key={book.english} delay={i * 0.12}>
              <article className="group" data-cursor>
                <div className="relative" style={{ perspective: "1200px" }}>
                  <motion.div
                    whileHover={{
                      rotateY: -12,
                      y: -12,
                      scale: 1.02,
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d", willChange: "transform" }}
                    className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-line shadow-[0_16px_48px_rgba(0,0,0,0.6)] transition-shadow duration-700 group-hover:border-ember/20 group-hover:shadow-[25px_25px_50px_rgba(0,0,0,0.85),0_0_40px_rgba(232,163,61,0.12)]"
                  >
                    <img
                      src={book.cover}
                      alt={`${book.english} book cover`}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    {/* spine */}
                    <div className="absolute inset-y-0 left-0 w-[12px] bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
                    {/* gloss */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                    {/* overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-5">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-bone/20 bg-black/40 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.26em] text-bone/90 backdrop-blur-sm">
                          {book.language}
                        </span>
                        <BookOpen className="h-3.5 w-3.5 text-bone/60" />
                      </div>
                      <div>
                        <h3
                          className={
                            book.language === "Marathi"
                              ? "font-marathi text-[1.7rem] leading-tight text-bone drop-shadow-lg"
                              : "font-display text-xl font-semibold leading-tight text-bone drop-shadow-lg"
                          }
                        >
                          {book.marathi}
                        </h3>
                        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-bone/70">
                          {book.english}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* shadow */}
                  <div className="mx-auto mt-3 h-3 w-3/4 rounded-full bg-black/50 blur-md transition-all duration-700 group-hover:w-2/3" />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <p className="max-w-[85%] text-[13px] leading-relaxed text-sand">{book.desc}</p>
                  <a
                    href="https://www.amazon.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-bone transition-all duration-300 hover:border-ember hover:bg-ember hover:text-ink hover:shadow-[0_0_12px_rgba(232,163,61,0.4)]"
                    aria-label={`Get ${book.english}`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.28em] text-faint transition-colors duration-300 group-hover:text-ember">
                  Get the book — Amazon
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* journey strip */}
      <div className="mt-24 border-y border-line bg-coal/40 py-9 md:mt-32">
        <Marquee slow>
          {journey.map((step) => (
            <span key={step} className="mx-8 flex items-center gap-8 md:mx-12 md:gap-12">
              <span className="font-display text-4xl font-light italic text-bone/80 md:text-5xl">{step}</span>
              <ArrowRight className="h-5 w-5 text-ember md:h-7 md:w-7" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
