import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import HeroSprite from "../HeroSprite";
import HeroIntro, { rise } from "./HeroIntro";
import { useIsDark } from "@/hooks/useTheme";

// The meadow is a few hundred KB of scene code, so it loads after the page.
const MeadowSundown = lazy(() => import("../MeadowSundown"));
const GlimmerVale = lazy(() => import("../GlimmerVale"));

const hasWebGL2 = () => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

/**
 * The hero is one meadow. Light theme is golden hour, dark theme is night,
 * and the theme switch runs the sun down (or up) across the scene.
 */
const HeroMeadow = () => {
  const dark = useIsDark();
  const [scene, setScene] = useState<"none" | "3d" | "flat">("none");
  useEffect(() => {
    setScene(hasWebGL2() ? "3d" : "flat");
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* The scene bleeds in from the right; the text sits on plain page background */}
      <div className="absolute inset-0 hero-scene">
        <Suspense fallback={null}>
          {scene === "3d" && (
            <MeadowSundown
              day={{ start: dark ? 3 : 0, scroll: "off" }}
              sky={{ haze: dark ? 100 : 60 }}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          )}
          {scene === "flat" && (
            <div className="absolute inset-0 pointer-events-none">
              <GlimmerVale density={40} sparkle={35} advanced={{ flowerSize: 70, glowStrength: 50 }} />
            </div>
          )}
        </Suspense>
      </div>

      <div className="relative pointer-events-none w-full mx-auto max-w-5xl px-6 md:px-10 pt-24 pb-20 md:py-24 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] items-center gap-6">
        <motion.div className="order-first md:order-last flex justify-center md:justify-end pointer-events-auto" {...rise(0.05)}>
          <HeroSprite />
        </motion.div>

        <HeroIntro note={dark ? "Switch the theme to bring the sun back." : "Switch the theme to watch the sun set."} />
      </div>
    </section>
  );
};

export default HeroMeadow;
