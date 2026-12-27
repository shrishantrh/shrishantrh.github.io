import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import GlimmerVale from "./GlimmerVale";
import DappleLight from "./DappleLight";
import HeroSprite from "./HeroSprite";
import NeuralinkMark from "./NeuralinkMark";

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

const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Night meadow, thinned out so it reads as a backdrop rather than a subject */}
    <div className="absolute inset-0 pointer-events-none">
      <GlimmerVale density={40} sparkle={35} advanced={{ flowerSize: 70, glowStrength: 50 }} />
    </div>
    {/* Moonlight through leaves, screened over the meadow; the cursor drags it */}
    <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-70">
      <DappleLight
        light="#c9d8ff"
        halo="#2a3bb0"
        background="#000000"
        speed={3}
        dapples={{ spotSize: 9, density: 0.5, smallSpots: 0.3, stretch: 3.5 }}
        look={{ glow: 0.6, contrast: 1.05, softness: 1, grain: 0.15 }}
        pointer={{ cursor: true, strength: 6, reach: 6, trail: 6 }}
        advanced={{ ambient: 0.15, cluster: 0.7, balance: 0 }}
      />
    </div>
    {/* Darken the left where the text sits; leave the right open for the sprite */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "linear-gradient(90deg, hsl(225 25% 5% / 0.82) 0%, hsl(225 25% 5% / 0.55) 45%, hsl(225 25% 5% / 0.1) 75%, transparent 100%)",
      }}
    />
    <div
      className="absolute inset-0 pointer-events-none md:hidden"
      style={{ background: "linear-gradient(180deg, hsl(225 25% 5% / 0.2), hsl(225 25% 5% / 0.75))" }}
    />
    {/* Fade into the page */}
    <div
      className="absolute inset-x-0 bottom-0 h-48 pointer-events-none z-10"
      style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--background)))" }}
    />

    {/* Always a night scene, so the content keeps the dark palette */}
    <div className="dark relative z-20 w-full mx-auto max-w-5xl px-6 md:px-10 pt-24 pb-20 md:py-24 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] items-center gap-6 md:gap-6">
      {/* Sprite: above the text on phones, beside it on desktop */}
      <motion.div className="order-first md:order-last flex justify-center md:justify-end" {...rise(0.05)}>
        <HeroSprite />
      </motion.div>

      <div className="text-center md:text-left">
        <motion.p className="flex items-center justify-center md:justify-start gap-2 text-sm text-white/60" {...rise(0.1)}>
          <NeuralinkMark className="h-3 w-auto text-white/80" />
          Incoming SWE Intern @ Neuralink · UIUC
        </motion.p>

        <motion.h1
          className="mt-4 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[1.02]"
          style={{
            background: "linear-gradient(180deg, #ffffff 30%, rgba(255,255,255,0.7))",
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

        <motion.p className="mt-5 text-lg text-white/65 max-w-md mx-auto md:mx-0 leading-relaxed" {...rise(0.2)}>
          Building at the intersection of technology and healthcare. ML researcher, software developer, and founder.
        </motion.p>

        <motion.div className="mt-8 flex items-center justify-center md:justify-start gap-3" {...rise(0.3)}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:scale-[1.03]"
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
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-md text-white/80 transition-all duration-300 hover:bg-white/15 hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
