import { motion } from "framer-motion";
import ReasoningHelix from "../ReasoningHelix";
import { rise, socials } from "./HeroIntro";

/** The bare version: a helix in the middle, the name underneath, nothing else. */
const HeroHelix = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
    <motion.div className="text-foreground" {...rise(0)}>
      <ReasoningHelix size={120} dots={18} cycle={5} />
    </motion.div>
    <motion.h1 className="mt-10 text-2xl md:text-3xl font-medium tracking-[-0.02em]" {...rise(0.15)}>
      Shrishant Hattarki
    </motion.h1>
    <motion.p className="mt-2 text-sm text-muted-foreground" {...rise(0.25)}>
      Incoming SWE Intern @ Neuralink · UIUC
    </motion.p>
    <motion.div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground" {...rise(0.35)}>
      <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="link">Resume</a>
      {socials.map(({ href, label }) => (
        <a key={label} href={href} target={label !== "Email" ? "_blank" : undefined} rel={label !== "Email" ? "noopener noreferrer" : undefined} className="link">
          {label}
        </a>
      ))}
    </motion.div>
  </section>
);

export default HeroHelix;
