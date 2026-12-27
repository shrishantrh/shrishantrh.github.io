import { ArrowUpRight } from "lucide-react";
import Eyebrow from "./Eyebrow";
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
    <section id="involvement" className="container-narrow py-24 md:py-32 border-t border-border">
      <FadeIn>
        <Eyebrow n="04" className="mb-4">
          Involvement
        </Eyebrow>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-12">Off the clock.</h2>
      </FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
        {activities.map((a, i) => {
          const body = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground tabular">0{i + 1}</span>
                {a.link && (
                  <ArrowUpRight
                    size={16}
                    className="text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                )}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-foreground">{a.role}</h3>
              <div className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
                {a.logo && <img src={a.logo} alt="" className="w-4 h-4 rounded-sm object-contain grayscale opacity-70" />}
                <span>{a.org}</span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{a.description}</p>
            </>
          );
          const cls = "group block border-t border-border pt-6 h-full";
          return (
            <FadeIn key={a.role} delay={i * 80}>
              {a.link ? (
                <a href={a.link} target="_blank" rel="noopener noreferrer" className={cls}>
                  {body}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
};

export default Involvement;
