import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function AmbientSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 18, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden"
      style={{ opacity: 0.9 }}
    >
      <motion.div
        className="absolute h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(232,163,61,0.14),rgba(232,163,61,0.05)_34%,rgba(217,98,47,0.03)_52%,transparent_72%)] blur-3xl"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      />
      <motion.div
        className="absolute h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(245,200,66,0.08),transparent_70%)] blur-2xl"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          scale: 0.7,
          willChange: "transform",
        }}
      />
    </motion.div>
  );
}
