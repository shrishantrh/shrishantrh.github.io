import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import FadeIn from "./FadeIn";
import NeuralinkMark from "./NeuralinkMark";
import jvalaLogo from "@/assets/logos/jvala.png";
import jeevLogo from "@/assets/logos/jeev.png";
import uicLogo from "@/assets/logos/uic-robotics.png";
import argonneLogo from "@/assets/logos/argonne.png";

const experiences = [
  {
    role: "Software Engineering Intern, Internal Apps",
    company: "Neuralink",
    period: "Spring 2027",
    description: "Incoming.",
    link: "https://neuralink.com",
    logo: null,
  },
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
    <ul>
      {experiences.map((e, i) => (
        <FadeIn key={e.company} delay={i * 70}>
          <li>
            <a
              href={e.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-6 py-5 -mx-4 px-4 rounded-xl transition-colors duration-300 hover:bg-secondary/80"
            >
              <span className="text-sm text-muted-foreground tabular pt-0.5">{e.period}</span>
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-medium text-foreground">
                    {e.role}
                    <span className="text-muted-foreground font-normal"> · {e.company}</span>
                  </h3>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 mt-0.5 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{e.description}</p>
                {e.company === "Neuralink" && (
                  <NeuralinkMark className="mt-3 h-4 w-auto text-foreground opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                )}
                {e.logo && (
                  <img
                    src={e.logo}
                    alt=""
                    className="mt-3 h-5 w-auto max-w-[90px] object-contain grayscale opacity-50 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                )}
              </div>
            </a>
          </li>
        </FadeIn>
      ))}
    </ul>
  </Section>
);

export default Experience;
