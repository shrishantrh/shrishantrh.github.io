import { lazy, Suspense, useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroSprite from "./HeroSprite";
import NeuralinkMark from "./NeuralinkMark";
import { useIsDark } from "@/hooks/useTheme";

// The meadow is a few hundred KB of scene code, so it loads after the page.
const MeadowSundown = lazy(() => import("./MeadowSundown"));
const GlimmerVale = lazy(() => import("./GlimmerVale"));

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const socials = [
  { href: "https://github.com/shrishantrh", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/shrishanth", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:shatt@illinois.edu", icon: Mail, label: "Email" },
];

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
const Hero = () => {
  const dark = useIsDark();
  const [scene, setScene] = useState<"none" | "3d" | "flat">("none");
  useEffect(() => {
    setScene(hasWebGL2() ? "3d" : "flat");
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          {scene === "3d" && (
            <MeadowSundown
              day={{ start: dark ? 3 : 1, scroll: "off" }}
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
      {/* Darken (or lighten) the left where the text sits */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, hsl(var(--background) / 0.78) 0%, hsl(var(--background) / 0.45) 42%, hsl(var(--background) / 0.05) 72%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{ background: "linear-gradient(180deg, hsl(var(--background) / 0.15), hsl(var(--background) / 0.75))" }}
      />
      {/* Fade into the page */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--background)))" }}
      />

      <div className="relative pointer-events-none w-full mx-auto max-w-5xl px-6 md:px-10 pt-24 pb-20 md:py-24 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] items-center gap-6">
        <motion.div className="order-first md:order-last flex justify-center md:justify-end pointer-events-auto" {...rise(0.05)}>
          <HeroSprite />
        </motion.div>

        <div className="text-center md:text-left pointer-events-auto">
          <motion.p className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground" {...rise(0.1)}>
            <NeuralinkMark className="h-3 w-auto text-foreground/80" />
            Incoming SWE Intern @ Neuralink · UIUC
          </motion.p>

          <motion.h1
            className="mt-4 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[1.02]"
            style={{
              background: "linear-gradient(180deg, hsl(var(--foreground)) 30%, hsl(var(--foreground) / 0.7))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
            {...rise(0.15)}
          >
            Shrishant
            <br />
            Hattarki
          </motion.h1>

          <motion.p className="mt-5 text-lg text-foreground/70 max-w-md mx-auto md:mx-0 leading-relaxed" {...rise(0.2)}>
            Building at the intersection of technology and healthcare. ML researcher, software developer, and founder.
          </motion.p>

          <motion.div className="mt-8 flex items-center justify-center md:justify-start gap-3" {...rise(0.3)}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:scale-[1.03]"
            >
              Resume
              <ArrowUpRight size={14} />
            </a>
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-foreground/15 bg-background/40 backdrop-blur-md text-foreground/80 transition-all duration-300 hover:bg-background/70 hover:text-foreground"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>

          <motion.p className="mt-8 text-xs text-muted-foreground" {...rise(0.45)}>
            {dark ? "Switch the theme to bring the sun back." : "Switch the theme to watch the sun set."}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
