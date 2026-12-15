import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Send } from "lucide-react";
import { contactLinks } from "../data/content";
import { SectionHead } from "./ui/SectionHead";
import { Reveal, RevealLine } from "./ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line pt-28 md:pt-40">
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[70vw] -translate-x-1/2 rounded-full bg-ember/[0.07] blur-[160px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="05"
          eyebrow="Contact"
          title={
            <>
              Let us build or write
              <br />
              <em className="italic text-ember glow-ember">something together</em>.
            </>
          }
        />

        {/* oversized email */}
        <Reveal>
          <a
            href="mailto:abhishekchendake23@gmail.com"
            className="group mt-4 block"
          >
            <span className="font-display text-[7vw] font-light leading-none tracking-tight text-bone transition-colors duration-500 group-hover:text-ember sm:text-[5.5vw] lg:text-[4.5vw]">
              <RevealLine>abhishekchendake23</RevealLine>
              <RevealLine delay={0.1} className="flex items-baseline gap-4">
                @gmail.com
                <ArrowUpRight className="mb-1 inline h-[0.5em] w-[0.5em] text-ember opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" />
              </RevealLine>
            </span>
          </a>
        </Reveal>

        {/* links grid */}
        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {contactLinks.map((link, i) => (
            <Reveal key={link.label} delay={i * 0.06} className="h-full">
              <motion.a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ backgroundColor: "rgba(20,18,13,1)" }}
                className="group flex h-full flex-col justify-between gap-10 bg-ink p-6 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-faint transition-colors duration-300 group-hover:text-ember">
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-all duration-300 group-hover:rotate-45 group-hover:text-ember" />
                </div>
                <span className="text-[13px] leading-snug text-bone/90">{link.value}</span>
                <div className="h-px w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </motion.a>
            </Reveal>
          ))}
        </div>

        {/* availability */}
        <Reveal>
          <div className="mt-14 flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl border border-line bg-coal/70 p-8 backdrop-blur-sm md:flex-row md:items-center md:p-14">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/40 to-transparent" />
            <div className="flex items-start gap-5">
              <span className="relative mt-1.5 flex h-3 w-3 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-ember shadow-[0_0_10px_rgba(232,163,61,0.8)]" />
              </span>
              <div>
                <h4 className="font-display text-2xl font-light text-bone md:text-3xl">
                  Available for writing and enquiries
                </h4>
                <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em] text-sand">
                  <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-ember" /> Mon – Sat · 10 AM – 6 PM</span>
                  <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-ember" /> Mulegaon, Solapur</span>
                </div>
              </div>
            </div>
            <a
              href="mailto:abhishekchendake23@gmail.com"
              className="group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-ember px-9 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(232,163,61,0.5)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Send a message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* ── footer ── */}
      <footer className="relative mt-28 overflow-hidden border-t border-line md:mt-36">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-marathi text-[20vw] leading-none text-stroke opacity-[0.09]"
        >
          विचारांचा महासागर
        </span>

        <div className="relative mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-7 px-5 py-14 md:flex-row md:px-10">
          <div className="flex items-center gap-3.5">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-coal font-marathi text-xl text-ember shadow-[0_0_15px_rgba(232,163,61,0.2)]">
              अ
            </span>
            <div>
              <p className="font-display text-base text-bone">Abhi</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-faint">Developer · Author</p>
            </div>
          </div>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            <Mail className="h-3.5 w-3.5 text-ember" />
            © {new Date().getFullYear()} Abhishek Chendake — Solapur, India
          </p>
          <a href="#top" className="sweep font-mono text-[9px] uppercase tracking-[0.28em] text-sand transition-colors hover:text-ember">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
