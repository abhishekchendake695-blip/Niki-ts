import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { navLinks } from "../data/content";

export function SectionDock() {
  const sections = useMemo(() => [{ label: "Top", href: "#top" }, ...navLinks], []);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const ids = sections.map((s) => s.href.replace("#", "")).filter(Boolean);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed right-5 top-1/2 z-[85] hidden -translate-y-1/2 xl:block"
      aria-label="Section dock"
    >
      <div className="pointer-events-auto rounded-full border border-line bg-ink/70 px-3 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <div className="flex flex-col items-center gap-3">
          {sections.map((item, index) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3"
                aria-label={item.label}
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-faint transition-colors duration-300 group-hover:text-sand">
                  {String(index).padStart(2, "0")}
                </span>
                <span className="relative block h-9 w-[2px] overflow-hidden rounded-full bg-line">
                  <motion.span
                    className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-ember via-gold to-ember"
                    animate={{ height: isActive ? "100%" : "28%", opacity: isActive ? 1 : 0.55 }}
                    transition={{ duration: 0.35 }}
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}
