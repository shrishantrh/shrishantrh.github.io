import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "./Eyebrow";
import jvalaLogo from "@/assets/logos/jvala.png";
import jeevLogo from "@/assets/logos/jeev.png";
import uicLogo from "@/assets/logos/uic-robotics.png";
import argonneLogo from "@/assets/logos/argonne.png";

const experiences = [
  {
    role: "Founder & CEO",
    company: "Jvala",
    location: "Champaign, IL",
    period: "2025 — Now",
    description: "AI-powered chronic condition tracker. Won UIUC Startup Weekend. Raised $20K+ from 1517 Fund.",
    link: "https://jvala.tech",
    logo: jvalaLogo,
  },
  {
    role: "Software Development Intern",
    company: "Jeev Lifeworks",
    location: "Bengaluru, India",
    period: "2022 — Now",
    description:
      "Built a production OCR system for FDA medical data migration, processing 10K+ documents monthly. Optimized pharmacovigilance signal detection on FDA's 15M+ record FAERS dataset.",
    link: "https://jeevlifeworks.com",
    logo: jeevLogo,
  },
  {
    role: "Research Assistant",
    company: "UIC Robotics and Motion Lab",
    location: "Chicago, IL",
    period: "2024 — 2025",
    description:
      "Developed autonomous pathfinding for Unitree Go1 quadruped robots using real-time stereo vision, benchmarked against motion capture.",
    link: "https://pab47.github.io/",
    logo: uicLogo,
  },
  {
    role: "Machine Learning Researcher",
    company: "Argonne National Laboratory",
    location: "Lemont, IL",
    period: "2023 — 2024",
    description:
      "Built LSTM classifiers to predict thermoacoustic instability in aerospace propulsion systems. Published on IMSA Digital Commons.",
    link: "https://www.anl.gov/taps/advanced-propulsion-and-power",
    logo: argonneLogo,
  },
];

const Card = ({ exp, i }: { exp: (typeof experiences)[number]; i: number }) => (
  <a
    href={exp.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-col w-[85vw] max-w-[440px] md:w-[440px] h-[380px] md:h-[420px] shrink-0 rounded-3xl border border-border bg-secondary/60 p-7 md:p-8 transition-all duration-300 hover:border-foreground/20 hover:bg-secondary"
  >
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground tabular">0{i + 1}</span>
      <span className="text-sm text-muted-foreground tabular">{exp.period}</span>
    </div>
    <div className="mt-auto">
      <img src={exp.logo} alt="" className="h-9 w-auto max-w-[120px] object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100" />
      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-foreground leading-tight">{exp.role}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {exp.company} · {exp.location}
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{exp.description}</p>
    </div>
    <ArrowUpRight
      size={18}
      className="absolute top-7 right-7 md:top-8 md:right-8 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
    />
  </a>
);

/** On wide screens the timeline pins and scrolls sideways; on phones it is a swipeable row. */
const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      setShift(Math.max(0, track.scrollWidth - window.innerWidth + pad));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section id="experience" className="border-t border-border">
      {/* desktop: pinned horizontal scroll */}
      <div ref={ref} className="hidden md:block relative h-[300vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="container-narrow w-full flex items-end justify-between mb-10">
            <div>
              <Eyebrow n="02" className="mb-4">
                Experience
              </Eyebrow>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-foreground">Four years, four places.</h2>
            </div>
            <p className="text-sm text-muted-foreground">Keep scrolling</p>
          </div>
          <motion.div ref={trackRef} style={{ x }} className="flex gap-5 w-max pl-[max(1.5rem,calc((100vw-64rem)/2+2.5rem))] pr-10">
            {experiences.map((e, i) => (
              <Card key={e.company} exp={e} i={i} />
            ))}
          </motion.div>
          <div className="container-narrow w-full mt-10">
            <div className="h-px bg-border relative overflow-hidden">
              <motion.div style={{ width: bar }} className="absolute inset-y-0 left-0 bg-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* phone: a swipeable row */}
      <div className="md:hidden py-20">
        <div className="container-narrow">
          <Eyebrow n="02" className="mb-4">
            Experience
          </Eyebrow>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">Four years, four places.</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory [scrollbar-width:none]">
          {experiences.map((e, i) => (
            <div key={e.company} className="snap-start">
              <Card exp={e} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
