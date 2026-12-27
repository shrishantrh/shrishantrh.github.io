import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useState } from "react";
import Eyebrow from "./Eyebrow";

const STATEMENT =
  "I build technology that makes healthcare more accessible, intelligent, and evidence-based — from chronic condition tracking at Jvala to quadruped robots at UIC and propulsion research at Argonne.";

const Word = ({ children, progress, range }: { children: string; progress: ReturnType<typeof useScroll>["scrollYProgress"]; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {children}
    </motion.span>
  );
};

/** Words light up one by one as the statement scrolls into view. */
const Statement = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");
  return (
    <p ref={ref} className="text-[2rem] md:text-[3.4rem] leading-[1.12] font-semibold tracking-[-0.035em] text-foreground max-w-4xl">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}>
          {w}
        </Word>
      ))}
    </p>
  );
};

const stats = [
  { value: 20, prefix: "$", suffix: "K+", label: "raised from 1517 Fund" },
  { value: 10, suffix: "K+", label: "documents processed monthly" },
  { value: 15, suffix: "M+", label: "FAERS records optimized" },
  { value: 92, suffix: "%", label: "Alzheimer's detection accuracy" },
];

const Counter = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular">
      {prefix}
      {n}
      {suffix}
    </span>
  );
};

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
    {children}
  </a>
);

const Manifesto = () => {
  return (
    <section id="about" className="container-narrow pt-28 md:pt-40 pb-24 md:pb-32">
      <Eyebrow n="01" className="mb-10">
        About
      </Eyebrow>
      <Statement />

      <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 border-t border-border pt-10">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-4xl md:text-5xl font-semibold tracking-[-0.04em] text-foreground">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm text-muted-foreground max-w-[12rem]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 md:gap-20">
        <dl className="self-start">
          {[
            ["Studying", "Honors CS + Bioengineering, UIUC"],
            ["Building", "Jvala"],
            ["Based in", "Champaign, IL"],
            ["Open to", "Research, internships, collaborations"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[100px_1fr] py-3.5 text-sm border-b border-border last:border-0">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm the founder of <A href="https://jvala.tech">Jvala</A>, the first evidence-based chronic condition platform.
            We raised $20K+ from <A href="https://www.1517fund.com/">1517 Fund</A>, won first at UIUC's Startup Weekend,
            and pitched as a top 10 startup at CMU's NexHacks.
          </p>
          <p>
            Before that: autonomous quadruped pathfinding at <A href="https://pab47.github.io">UIC's Robotics and Motion Lab</A>,
            LSTM models for aerospace propulsion at <A href="https://anl.gov/taps/advanced-propulsion-and-power">Argonne National Laboratory</A>,
            and FDA drug safety algorithms at <A href="https://jeevlifeworks.com">Jeev Lifeworks</A>.
          </p>
          <p>Always down to connect with others working in any of these spaces.</p>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
