import Section from "./Section";
import FadeIn from "./FadeIn";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
    {children}
  </a>
);

const About = () => (
  <Section id="about" title="About">
    <FadeIn delay={80}>
    <div className="space-y-5 text-[17px] leading-[1.7] text-foreground/90">
      <p className="text-[22px] md:text-[26px] leading-[1.35] tracking-[-0.02em] text-foreground">
        I'm studying honors Computer Science and Bioengineering at the University of Illinois Urbana-Champaign. I care about
        the intersection of AI and healthcare: building technology that makes care more accessible, intelligent, and
        evidence-based.
      </p>
      <p>
        I'm the founder of <A href="https://jvala.tech">Jvala</A>, the first evidence-based chronic condition platform. We
        raised $20K+ from <A href="https://www.1517fund.com/">1517 Fund</A>, won first at UIUC's Startup Weekend, and pitched
        as a top 10 startup at CMU's NexHacks.
      </p>
      <p>
        On the research side, I've worked on autonomous quadruped pathfinding at{" "}
        <A href="https://pab47.github.io">UIC's Robotics and Motion Lab</A> and built LSTM models at{" "}
        <A href="https://anl.gov/taps/advanced-propulsion-and-power">Argonne National Laboratory</A> for aerospace
        propulsion systems. I've also interned at <A href="https://jeevlifeworks.com">Jeev Lifeworks</A>, optimizing FDA
        drug safety algorithms.
      </p>
      <p className="text-muted-foreground">Always down to connect with others working in any of these spaces.</p>
    </div>
    </FadeIn>
  </Section>
);

export default About;
