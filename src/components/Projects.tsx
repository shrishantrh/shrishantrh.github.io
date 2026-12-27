import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import jvalaLogo from "@/assets/logos/jvala.png";
import ardenLogo from "@/assets/logos/arden.png";
import butterflyLogo from "@/assets/logos/butterfly.png";

interface Project {
  name: string;
  tagline: string;
  description: string;
  links: { label: string; url: string }[];
  award: string | null;
  tech: string[];
  logo?: string;
}

const featured: Project[] = [
  {
    name: "Jvala",
    tagline: "Evidence-based chronic condition platform",
    description:
      "Health monitoring platform that uses AI to help patients track and manage chronic conditions. Won 1st at UIUC Startup Weekend and pitched as a top 10 startup at CMU's NexHacks.",
    links: [
      { label: "Website", url: "https://jvala.tech" },
      { label: "App Store", url: "https://apps.apple.com/us/app/jvala/id6759641361" },
    ],
    award: "$20K+ backing from 1517 Fund",
    tech: ["AI/ML", "Healthcare", "React Native", "iOS"],
    logo: jvalaLogo,
  },
  {
    name: "Arden",
    tagline: "Real-time AI psychiatric diagnostic copilot",
    description:
      "Multimodal copilot that watches and listens to psychiatric interviews, surfacing diagnostic signals clinicians might miss. Analyzes 28 biometric measurements via video, detects 50+ crisis keywords in speech, and generates DSM-5-coded clinical reports in real time.",
    links: [
      { label: "Devpost", url: "https://devpost.com/software/project-v813inysf24z" },
      { label: "Demo", url: "https://www.youtube.com/watch?v=GlrNu1b3Bxg" },
    ],
    award: "Top 10, NexHacks 2026 at CMU",
    tech: ["LiveKit", "Overshoot", "Gemini", "React", "Supabase"],
    logo: ardenLogo,
  },
  {
    name: "Butterfly",
    tagline: "Realtime intelligence for CAT inspections",
    description:
      "Multimodal AI co-pilot that turns heavy equipment inspections into a hands-free, voice-driven workflow. Technicians walk and talk while Butterfly transcribes speech and analyzes live video to auto-fill a 38-item inspection form, cross-validate findings, and generate PDF reports with parts recommendations.",
    links: [
      { label: "Try it", url: "https://usebutterfly.lovable.app/" },
      { label: "Devpost", url: "https://devpost.com/software/butterfly-aslk19" },
      { label: "Demo", url: "https://www.youtube.com/watch?v=hZcuh3qi-ik" },
    ],
    award: "HackIllinois 2026",
    tech: ["Gemini 2.5", "React", "Firecrawl", "Supabase"],
    logo: butterflyLogo,
  },
  {
    name: "ParkPal",
    tagline: "Voice-native end-to-end parking navigation",
    description:
      "Guides drivers from city streets to an open spot inside a garage. YOLOv8 computer vision on CCTV feeds detects open spots, predicts availability hours ahead, and gives turn-by-turn in-lot navigation, all hands-free.",
    links: [{ label: "Devpost", url: "https://devpost.com/software/parkpal-8x6pgk" }],
    award: "UIUC Keywords AI Hackathon 2026",
    tech: ["YOLOv8", "Google Maps", "ElevenLabs", "Keywords AI"],
  },
];

const more: Project[] = [
  {
    name: "Neurovision",
    tagline: "Medical AI diagnostic platform",
    description:
      "CNN-based early-stage Alzheimer's detection from MRI scans at 92% accuracy, with a HIPAA-compliant pipeline for medical imaging.",
    links: [],
    award: null,
    tech: ["TensorFlow", "Python", "Medical Imaging"],
  },
  {
    name: "Agricare",
    tagline: "Agricultural disease detection",
    description:
      "Computer vision app for crop disease identification with treatment recommendations. Custom CNN with OpenCV for real-time analysis.",
    links: [],
    award: null,
    tech: ["OpenCV", "CNN", "Mobile"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="section-grid">
        <FadeIn>
          <h2 className="section-label">Projects</h2>
        </FadeIn>

        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featured.map((p, i) => (
              <FadeIn key={p.name} delay={i * 60} className="h-full">
                <article className="group h-full flex flex-col rounded-3xl border border-border bg-secondary/60 p-6 md:p-7 transition-all duration-300 hover:border-foreground/20 hover:bg-secondary">
                  <div className="flex items-center gap-3">
                    {p.logo ? (
                      <img src={p.logo} alt="" className="w-8 h-8 rounded-lg object-contain" />
                    ) : (
                      <span className="w-8 h-8 rounded-lg bg-foreground/10 flex items-center justify-center text-xs font-semibold text-foreground">
                        {p.name[0]}
                      </span>
                    )}
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground leading-tight">{p.name}</h3>
                      <p className="text-sm text-muted-foreground">{p.tagline}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground flex-1">{p.description}</p>

                  {p.award && <p className="mt-5 text-sm text-foreground">{p.award}</p>}
                  <p className="mt-1 text-sm text-muted-foreground">{p.tech.join(" · ")}</p>

                  {p.links.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-border flex flex-wrap gap-x-5 gap-y-2">
                      {p.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="arrow-link text-sm font-medium"
                        >
                          {l.label}
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={120}>
            <div className="mt-14">
              <p className="text-sm text-muted-foreground mb-2">Earlier</p>
              <div className="hairline-list">
                {more.map((p) => (
                  <div key={p.name} className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-8 py-5">
                    <h3 className="text-base font-medium text-foreground">{p.name}</h3>
                    <div>
                      <p className="text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
                      <p className="mt-1.5 text-sm text-muted-foreground/70">{p.tech.join(" · ")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Projects;
