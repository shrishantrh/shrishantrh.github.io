import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import jvalaLogo from "@/assets/logos/jvala.png";
import jeevLogo from "@/assets/logos/jeev.png";
import uicLogo from "@/assets/logos/uic-robotics.png";
import argonneLogo from "@/assets/logos/argonne.png";

const experiences = [
  {
    role: "Founder & CEO",
    company: "Jvala",
    location: "Champaign, IL",
    period: "2025 – Now",
    description: "AI-powered chronic condition tracker. Won UIUC Startup Weekend. Raised $20K+ from 1517 Fund.",
    link: "https://jvala.tech",
    logo: jvalaLogo,
  },
  {
    role: "Software Development Intern",
    company: "Jeev Lifeworks",
    location: "Bengaluru, India",
    period: "2022 – Now",
    description:
      "Built a production OCR system for FDA medical data migration, processing 10K+ documents monthly. Optimized pharmacovigilance signal detection on FDA's 15M+ record FAERS dataset.",
    link: "https://jeevlifeworks.com",
    logo: jeevLogo,
  },
  {
    role: "Research Assistant",
    company: "UIC Robotics and Motion Lab",
    location: "Chicago, IL",
    period: "2024 – 2025",
    description:
      "Developed autonomous pathfinding for Unitree Go1 quadruped robots using real-time stereo vision, benchmarked against motion capture.",
    link: "https://pab47.github.io/",
    logo: uicLogo,
  },
  {
    role: "Machine Learning Researcher",
    company: "Argonne National Laboratory",
    location: "Lemont, IL",
    period: "2023 – 2024",
    description:
      "Built LSTM classifiers to predict thermoacoustic instability in aerospace propulsion systems. Published on IMSA Digital Commons.",
    link: "https://www.anl.gov/taps/advanced-propulsion-and-power",
    logo: argonneLogo,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="section-grid">
        <FadeIn>
          <h2 className="section-label">Experience</h2>
        </FadeIn>

        <div className="hairline-list">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.company} delay={i * 60}>
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 md:grid-cols-[120px_1fr] gap-1 md:gap-8 py-7 -mx-4 px-4 rounded-2xl transition-colors duration-300 hover:bg-secondary/70"
              >
                <span className="text-sm text-muted-foreground tabular pt-0.5">{exp.period}</span>
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base md:text-lg font-medium tracking-[-0.01em] text-foreground">{exp.role}</h3>
                      <div className="mt-0.5 flex items-center gap-2 text-sm text-muted-foreground">
                        <img
                          src={exp.logo}
                          alt=""
                          className="w-4 h-4 rounded-sm object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                        />
                        <span>{exp.company}</span>
                        <span className="text-border">·</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 mt-1 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                    />
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-xl">{exp.description}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
