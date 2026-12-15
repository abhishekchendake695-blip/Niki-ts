import type { ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  slow?: boolean;
  className?: string;
};

export function Marquee({ children, slow, className }: MarqueeProps) {
  return (
    <div className={`relative flex overflow-hidden ${className ?? ""}`}>
      <div className={`flex w-max shrink-0 items-center ${slow ? "animate-marquee-slow" : "animate-marquee"}`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
