import { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CustomCursor } from "./components/CustomCursor";
import { AmbientSpotlight } from "./components/AmbientSpotlight";
import { SectionDock } from "./components/SectionDock";
import { Preloader } from "./components/Preloader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Software } from "./components/Software";
import { Books } from "./components/Books";
import { Credentials } from "./components/Credentials";
import { Contact } from "./components/Contact";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.4 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[150] h-[2px] origin-left bg-gradient-to-r from-ember via-gold to-flame"
      style={{ scaleX }}
    />
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <div className="grain scanlines relative min-h-screen bg-ink text-bone">
      <AmbientSpotlight />
      <CustomCursor />
      <Preloader onDone={handleDone} />

      {/* main content fades in after preloader */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <ScrollProgress />
        <SectionDock />
        <Nav />
        <main>
          <Hero />
          <About />
          <Software />
          <Books />
          <Credentials />
          <Contact />
        </main>
      </motion.div>
    </div>
  );
}
