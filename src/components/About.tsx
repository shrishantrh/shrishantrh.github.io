import FadeIn from "./FadeIn";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
    {children}
  </a>
);

const now = [
  { k: "Studying", v: "Honors CS + Bioengineering, UIUC" },
  { k: "Building", v: "Jvala, an evidence-based chronic condition platform" },
  { k: "Based in", v: "Champaign, IL" },
];

const About = () => {
  return (
    <section id="about" className="section border-t-0">
      <div className="section-grid">
        <FadeIn>
          <h2 className="section-label">About</h2>
        </FadeIn>

        <div>
          <FadeIn>
            <p className="text-2xl md:text-[2rem] md:leading-[1.25] font-medium tracking-[-0.02em] text-foreground">
              I'm passionate about the intersection of AI and healthcare, building technology that makes care more
              accessible, intelligent, and evidence-based.
            </p>
          </FadeIn>

          <FadeIn delay={80}>
            <div className="mt-10 space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">
              <p>
                I'm the founder of <A href="https://jvala.tech">Jvala</A>, the first evidence-based chronic condition
                platform. We raised $20K+ from <A href="https://www.1517fund.com/">1517 Fund</A>, won first at UIUC's
                Startup Weekend, and pitched as a top 10 startup at CMU's NexHacks.
              </p>
              <p>
                On the research side, I've worked on autonomous quadruped pathfinding at{" "}
                <A href="https://pab47.github.io">UIC's Robotics and Motion Lab</A> and built LSTM models at{" "}
                <A href="https://anl.gov/taps/advanced-propulsion-and-power">Argonne National Laboratory</A> for
                aerospace propulsion systems. I've also interned at <A href="https://jeevlifeworks.com">Jeev Lifeworks</A>,
                optimizing FDA drug safety algorithms.
              </p>
              <p>Always down to connect with others working in any of these spaces.</p>
            </div>
          </FadeIn>

          <FadeIn delay={160}>
            <dl className="mt-12 hairline-list max-w-2xl">
              {now.map(({ k, v }) => (
                <div key={k} className="grid grid-cols-[110px_1fr] py-3.5 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
