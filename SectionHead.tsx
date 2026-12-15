import { Reveal } from "./Reveal";

type SectionHeadProps = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  note?: string;
};

export function SectionHead({ index, eyebrow, title, note }: SectionHeadProps) {
  return (
    <div className="mb-16 md:mb-24">
      <Reveal>
        <div className="flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.4em] text-faint">
          <span className="text-ember drop-shadow-[0_0_6px_rgba(232,163,61,0.5)]">{index}</span>
          <span className="h-px w-10 bg-gradient-to-r from-ember/50 to-transparent" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal delay={0.08}>
          <h2 className="font-display text-4xl leading-[1.05] font-light tracking-tight text-bone sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h2>
        </Reveal>
        {note && (
          <Reveal delay={0.16}>
            <p className="max-w-xs text-[13px] leading-relaxed text-sand md:text-right">{note}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
