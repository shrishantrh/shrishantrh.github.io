import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import headshot from "@/assets/headshot.jpeg";
import GlimmerVale from "./GlimmerVale";
import HeroSprite from "./HeroSprite";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Night meadow backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <GlimmerVale />
      </div>
      {/* Scrim so the name and bio stay legible over the daisies */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 52% 40% at 50% 66%, hsl(225 25% 6% / 0.78), hsl(225 25% 6% / 0.35) 55%, transparent 100%)",
        }}
      />
      {/* Fade into the page */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none z-10"
        style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--background)))" }}
      />

      {/* The hero is always a night scene, so its content keeps the dark palette */}
      <div className="dark relative z-20 w-full max-w-3xl mx-auto text-center py-24">
        <motion.div className="flex justify-center" {...rise(0)}>
          <div className="relative">
            <HeroSprite />
            <div className="absolute bottom-[6%] right-[6%] rounded-full p-[3px] bg-black/40 backdrop-blur-md ring-1 ring-white/20 shadow-2xl">
              <img src={headshot} alt="Shrishant Hattarki" className="w-12 h-12 rounded-full object-cover" />
            </div>
          </div>
        </motion.div>

        <motion.div className="mt-8 flex justify-center" {...rise(0.1)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-md px-3.5 py-1.5 text-[13px] text-white/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            CS + Bioengineering at UIUC · Incoming SWE Intern, Neuralink
          </span>
        </motion.div>

        <motion.h1
          className="mt-6 text-5xl md:text-7xl font-semibold tracking-[-0.04em] leading-[1.02]"
          style={{
            background: "linear-gradient(180deg, #ffffff 30%, rgba(255,255,255,0.7))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
          {...rise(0.15)}
        >
          Shrishant Hattarki
        </motion.h1>

        <motion.p
          className="mt-5 text-lg md:text-xl text-white/70 max-w-lg mx-auto leading-relaxed tracking-[-0.01em]"
          {...rise(0.2)}
        >
          Building at the intersection of technology and healthcare. ML researcher, software developer, and founder.
        </motion.p>

        <motion.div className="mt-9 flex items-center justify-center gap-3" {...rise(0.3)}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:scale-[1.03]"
          >
            Resume
            <ArrowUpRight size={14} />
          </a>
          {[
            { href: "https://github.com/shrishantrh", icon: Github, label: "GitHub" },
            { href: "https://linkedin.com/in/shrishanth", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:shatt@illinois.edu", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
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

    </section>
  );
};

export default Hero;
