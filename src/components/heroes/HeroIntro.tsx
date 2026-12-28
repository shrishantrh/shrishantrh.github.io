import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import NeuralinkMark from "../NeuralinkMark";

const ease = [0.16, 1, 0.3, 1] as const;
export const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export const socials = [
  { href: "https://github.com/shrishantrh", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/shrishanth", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:shatt@illinois.edu", icon: Mail, label: "Email" },
];

/** The name, line, bio and links shared by the fuller heroes. */
const HeroIntro = ({ note }: { note?: string }) => (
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

          {note && (
            <motion.p className="mt-8 text-xs text-muted-foreground" {...rise(0.45)}>
              {note}
            </motion.p>
          )}
        </div>
);

export default HeroIntro;
