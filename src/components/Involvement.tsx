import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import foundersLogo from "@/assets/logos/founders.png";
import nobeLogo from "@/assets/logos/nobe.png";

const activities = [
  {
    role: "R&D Team Member",
    org: "Founders @ Illinois Entrepreneurs",
    description: "Working with DapUp, an athlete NIL management startup, on market research and product development.",
    link: "https://www.foundersillinois.org/",
    logo: foundersLogo,
  },
  {
    role: "Consulting Lead",
    org: "National Organization of Business and Engineering",
    description: "Leading a consulting project for QpiAI, developing a market expansion strategy for the Chicago tech sector.",
    link: "https://www.nobeillinois.org/",
    logo: nobeLogo,
  },
  {
    role: "FLL Mentor & Coach",
    org: "FIRST Robotics, Low Battery Team 62208",
    description: "Mentored the team to regional and sectional victories. Won the FIRST Coaches & Mentors Award.",
    link: null,
    logo: null,
  },
];

const Involvement = () => {
  return (
    <section id="involvement" className="section">
      <div className="section-grid">
        <FadeIn>
          <h2 className="section-label">Involvement</h2>
        </FadeIn>

        <div className="hairline-list">
          {activities.map((a, i) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base md:text-lg font-medium tracking-[-0.01em] text-foreground">{a.role}</h3>
                    <div className="mt-0.5 flex items-center gap-2 text-sm text-muted-foreground">
                      {a.logo && (
                        <img
                          src={a.logo}
                          alt=""
                          className="w-4 h-4 rounded-sm object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                        />
                      )}
                      <span>{a.org}</span>
                    </div>
                  </div>
                  {a.link && (
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 mt-1 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                    />
                  )}
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-xl">{a.description}</p>
              </>
            );
            const cls = "group block py-7 -mx-4 px-4 rounded-2xl transition-colors duration-300";
            return (
              <FadeIn key={a.role} delay={i * 60}>
                {a.link ? (
                  <a href={a.link} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-secondary/70`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Involvement;
