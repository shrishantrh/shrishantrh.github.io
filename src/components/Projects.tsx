import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import FadeIn from "./FadeIn";
import jvalaLogo from "@/assets/logos/jvala.png";
import ardenLogo from "@/assets/logos/arden.png";
import butterflyLogo from "@/assets/logos/butterfly.png";

interface Project {
  name: string;
  summary: string;
  note?: string;
  links: { label: string; url: string }[];
  logo?: string;
}

const projects: Project[] = [
  {
    name: "Jvala",
    summary:
      "Evidence-based chronic condition platform. AI that helps patients track and manage chronic conditions. Won 1st at UIUC Startup Weekend; top 10 at CMU's NexHacks; $20K+ from 1517 Fund.",
    links: [
      { label: "Website", url: "https://jvala.tech" },
      { label: "App Store", url: "https://apps.apple.com/us/app/jvala/id6759641361" },
    ],
    logo: jvalaLogo,
  },
  {
    name: "Arden",
    summary:
      "Real-time psychiatric diagnostic copilot. Watches and listens to interviews, surfacing signals clinicians might miss: 28 biometric measurements from video, 50+ crisis keywords in speech, DSM-5-coded reports.",
    note: "Top 10, NexHacks 2026",
    links: [
      { label: "Devpost", url: "https://devpost.com/software/project-v813inysf24z" },
      { label: "Demo", url: "https://www.youtube.com/watch?v=GlrNu1b3Bxg" },
    ],
    logo: ardenLogo,
  },
  {
    name: "Butterfly",
    summary:
      "Hands-free, voice-driven heavy equipment inspections. Transcribes speech and analyzes live video to fill a 38-item inspection form, cross-validate findings, and generate PDF reports with parts recommendations.",
    note: "HackIllinois 2026",
    links: [
      { label: "Try it", url: "https://usebutterfly.lovable.app/" },
      { label: "Devpost", url: "https://devpost.com/software/butterfly-aslk19" },
      { label: "Demo", url: "https://www.youtube.com/watch?v=hZcuh3qi-ik" },
    ],
    logo: butterflyLogo,
  },
  {
    name: "ParkPal",
    summary:
      "Voice-native parking navigation, from city streets to an open spot inside the garage. YOLOv8 on CCTV feeds detects open spots and predicts availability hours ahead.",
    note: "UIUC Keywords AI Hackathon 2026",
    links: [{ label: "Devpost", url: "https://devpost.com/software/parkpal-8x6pgk" }],
  },
  {
    name: "Neurovision",
    summary: "CNN-based early-stage Alzheimer's detection from MRI scans at 92% accuracy, with a HIPAA-compliant imaging pipeline.",
    links: [],
  },
  {
    name: "Agricare",
    summary: "Computer vision app for crop disease identification with treatment recommendations. Custom CNN with OpenCV for real-time analysis.",
    links: [],
  },
];

const Projects = () => (
  <Section id="projects" title="Projects">
    <ul>
      {projects.map((p, i) => (
        <FadeIn key={p.name} delay={i * 70}>
          <li className="group grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-6 py-5 -mx-4 px-4 rounded-xl transition-colors duration-300 hover:bg-secondary/80">
            <div className="flex items-center gap-2.5 sm:block">
              {p.logo ? (
                <img
                  src={p.logo}
                  alt=""
                  className="h-5 w-auto max-w-[80px] object-contain grayscale opacity-60 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                />
              ) : (
                <span className="text-sm text-muted-foreground">{p.note ? p.note.split(",")[0] : "Side project"}</span>
              )}
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[15px] font-medium text-foreground">{p.name}</h3>
                {p.note && <span className="text-sm text-muted-foreground shrink-0">{p.note}</span>}
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
              {p.links.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-x-4">
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="arrow-link text-sm">
                      {l.label}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        </FadeIn>
      ))}
    </ul>
  </Section>
);

export default Projects;
