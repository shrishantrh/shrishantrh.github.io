import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import HeroSprite from "../HeroSprite";
import HeroIntro, { rise } from "./HeroIntro";

const GlimmerVale = lazy(() => import("../GlimmerVale"));

/** The night meadow with the orb: the scene is always night here, whatever the theme. */
const HeroVale = () => {

  return (
    <section data-hero-dark className="relative min-h-screen flex items-center overflow-hidden bg-[hsl(225_25%_5%)]">
      <div className="absolute inset-0 pointer-events-none">
        <Suspense fallback={null}>
          <GlimmerVale density={40} sparkle={35} advanced={{ flowerSize: 70, glowStrength: 50 }} />
        </Suspense>
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(90deg, hsl(225 25% 5% / 0.82) 0%, hsl(225 25% 5% / 0.55) 45%, hsl(225 25% 5% / 0.1) 75%, transparent 100%)" }}
      />
      <div className="absolute inset-0 pointer-events-none md:hidden" style={{ background: "linear-gradient(180deg, hsl(225 25% 5% / 0.2), hsl(225 25% 5% / 0.8))" }} />
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none z-10" style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--background)))" }} />

      <div className="dark relative z-20 pointer-events-none w-full mx-auto max-w-5xl px-6 md:px-10 pt-24 pb-20 md:py-24 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] items-center gap-6">
        <motion.div className="order-first md:order-last flex justify-center md:justify-end pointer-events-auto" {...rise(0.05)}>
          <HeroSprite />
        </motion.div>

        <HeroIntro />
      </div>
    </section>
  );
};

export default HeroVale;
