import Section from "./Section";
import jvalaLogo from "@/assets/logos/jvala.png";
import jeevLogo from "@/assets/logos/jeev.png";
import uicLogo from "@/assets/logos/uic-robotics.png";
import argonneLogo from "@/assets/logos/argonne.png";

const experiences = [
  {
    role: "Founder & CEO",
    company: "Jvala",
    period: "2025 – Present",
    description: "AI-powered chronic condition tracker. Won UIUC Startup Weekend. Raised $20K+ from 1517 Fund.",
    link: "https://jvala.tech",
    logo: jvalaLogo,
  },
  {
    role: "Software Development Intern",
    company: "Jeev Lifeworks",
    period: "2022 – Present",
    description:
      "Built a production OCR system for FDA medical data migration, processing 10K+ documents monthly. Optimized pharmacovigilance signal detection on FDA's 15M+ record FAERS dataset.",
    link: "https://jeevlifeworks.com",
    logo: jeevLogo,
  },
  {
    role: "Research Assistant",
    company: "UIC Robotics and Motion Lab",
    period: "2024 – 2025",
    description:
      "Developed autonomous pathfinding for Unitree Go1 quadruped robots using real-time stereo vision, benchmarked against motion capture.",
    link: "https://pab47.github.io/",
    logo: uicLogo,
  },
  {
    role: "Machine Learning Researcher",
    company: "Argonne National Laboratory",
    period: "2023 – 2024",
    description:
      "Built LSTM classifiers to predict thermoacoustic instability in aerospace propulsion systems. Published on IMSA Digital Commons.",
    link: "https://www.anl.gov/taps/advanced-propulsion-and-power",
    logo: argonneLogo,
  },
];

const Experience = () => (
  <Section id="experience" title="Experience">
    <ul className="space-y-10">
      {experiences.map((e) => (
        <li key={e.company} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-6">
          <span className="text-sm text-muted-foreground tabular pt-0.5">{e.period}</span>
          <div>
            <h3 className="text-[15px] font-medium text-foreground">
              {e.role}
              <span className="text-muted-foreground font-normal">
                {" "}
                ·{" "}
                <a href={e.link} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  {e.company}
                </a>
              </span>
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{e.description}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Experience;
