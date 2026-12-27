import Section from "./Section";
import FadeIn from "./FadeIn";

const activities = [
  {
    role: "R&D Team Member",
    org: "Founders @ Illinois Entrepreneurs",
    description: "Working with DapUp, an athlete NIL management startup, on market research and product development.",
    link: "https://www.foundersillinois.org/",
  },
  {
    role: "Consulting Lead",
    org: "National Organization of Business and Engineering",
    description: "Leading a consulting project for QpiAI, developing a market expansion strategy for the Chicago tech sector.",
    link: "https://www.nobeillinois.org/",
  },
  {
    role: "FLL Mentor & Coach",
    org: "FIRST Robotics, Low Battery Team 62208",
    description: "Mentored the team to regional and sectional victories. Won the FIRST Coaches & Mentors Award.",
    link: null,
  },
];

const Involvement = () => (
  <Section id="involvement" title="Involvement">
    <ul className="space-y-2">
      {activities.map((a, i) => (
        <FadeIn key={a.role} delay={i * 70}>
        <li className="py-4 -mx-4 px-4 rounded-xl transition-colors duration-300 hover:bg-secondary/80">
          <h3 className="text-[15px] font-medium text-foreground">
            {a.role}
            <span className="text-muted-foreground font-normal">
              {" "}
              ·{" "}
              {a.link ? (
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  {a.org}
                </a>
              ) : (
                a.org
              )}
            </span>
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{a.description}</p>
        </li>
        </FadeIn>
      ))}
    </ul>
  </Section>
);

export default Involvement;
