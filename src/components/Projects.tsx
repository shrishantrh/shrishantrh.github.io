import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "./Eyebrow";
import FadeIn from "./FadeIn";
import jvalaLogo from "@/assets/logos/jvala.png";
import ardenLogo from "@/assets/logos/arden.png";
import butterflyLogo from "@/assets/logos/butterfly.png";

interface Link {
  label: string;
  url: string;
}

/** A bento tile with a spotlight that follows the cursor. */
const Tile = ({ className = "", children }: { className?: string; children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-border bg-secondary/60 transition-colors duration-300 hover:border-foreground/20 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--foreground) / 0.07), transparent 60%)" }}
      />
      <div className="relative h-full flex flex-col">{children}</div>
    </div>
  );
};

const Links = ({ links }: { links: Link[] }) =>
  links.length ? (
    <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="arrow-link text-sm font-medium">
          {l.label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  ) : null;

const Projects = () => {
  return (
    <section id="projects" className="container-narrow py-24 md:py-32 border-t border-border">
      <FadeIn>
        <Eyebrow n="03" className="mb-4">
          Projects
        </Eyebrow>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-12">
          Things I've shipped, mostly at 4am.
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-[minmax(0,auto)]">
        {/* Jvala: the big one */}
        <FadeIn className="md:col-span-4 md:row-span-2">
          <Tile className="h-full p-7 md:p-9 min-h-[420px]">
            <div className="pointer-events-none absolute -top-32 -right-24 w-96 h-96 rounded-full bg-[#1400F6]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-[#1400F6]/10 blur-3xl" />
            <div className="flex items-center justify-between">
              <img src={jvalaLogo} alt="" className="w-10 h-10 rounded-xl object-contain" />
              <span className="text-xs text-muted-foreground border border-border rounded-full px-3 py-1">Live on the App Store</span>
            </div>
            <div className="mt-auto pt-16">
              <h3 className="text-3xl md:text-5xl font-semibold tracking-[-0.04em] text-foreground">Jvala</h3>
              <p className="mt-2 text-lg text-muted-foreground">The first evidence-based chronic condition platform.</p>
              <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground max-w-xl">
                AI that helps patients track, predict and manage chronic conditions. Won 1st at UIUC Startup Weekend, pitched top 10 at
                CMU's NexHacks, and backed with $20K+ from 1517 Fund.
              </p>
              <p className="mt-4 text-sm text-muted-foreground/70">AI/ML · Healthcare · React Native · iOS</p>
            </div>
            <Links
              links={[
                { label: "Website", url: "https://jvala.tech" },
                { label: "App Store", url: "https://apps.apple.com/us/app/jvala/id6759641361" },
              ]}
            />
          </Tile>
        </FadeIn>

        <FadeIn delay={60} className="md:col-span-2 md:row-span-2">
          <Tile className="h-full p-7">
            <img src={ardenLogo} alt="" className="h-7 w-auto max-w-[110px] object-contain" />
            <h3 className="mt-10 text-2xl font-semibold tracking-[-0.03em] text-foreground">Arden</h3>
            <p className="mt-1 text-sm text-muted-foreground">Real-time AI psychiatric diagnostic copilot</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Watches and listens to psychiatric interviews, surfacing signals clinicians might miss: 28 biometric measurements from
              video, 50+ crisis keywords in speech, DSM-5-coded reports, all live.
            </p>
            <p className="mt-4 text-sm text-foreground">Top 10, NexHacks 2026 at CMU</p>
            <Links
              links={[
                { label: "Devpost", url: "https://devpost.com/software/project-v813inysf24z" },
                { label: "Demo", url: "https://www.youtube.com/watch?v=GlrNu1b3Bxg" },
              ]}
            />
          </Tile>
        </FadeIn>

        <FadeIn delay={120} className="md:col-span-3">
          <Tile className="h-full p-7">
            <div className="flex items-center gap-3">
              <img src={butterflyLogo} alt="" className="w-8 h-8 rounded-lg object-contain" />
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground leading-tight">Butterfly</h3>
                <p className="text-sm text-muted-foreground">Realtime intelligence for CAT inspections</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Hands-free, voice-driven heavy equipment inspections. Transcribes speech and analyzes live video to auto-fill a 38-item form,
              cross-validate findings, and generate PDF reports with parts recommendations.
            </p>
            <p className="mt-4 text-sm text-foreground">HackIllinois 2026</p>
            <Links
              links={[
                { label: "Try it", url: "https://usebutterfly.lovable.app/" },
                { label: "Devpost", url: "https://devpost.com/software/butterfly-aslk19" },
                { label: "Demo", url: "https://www.youtube.com/watch?v=hZcuh3qi-ik" },
              ]}
            />
          </Tile>
        </FadeIn>

        <FadeIn delay={180} className="md:col-span-3">
          <Tile className="h-full p-7">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-foreground text-background flex items-center justify-center text-sm font-semibold">P</span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground leading-tight">ParkPal</h3>
                <p className="text-sm text-muted-foreground">Voice-native parking navigation</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              From city streets to an open spot inside the garage. YOLOv8 on CCTV feeds detects open spots, predicts availability hours
              ahead, and gives turn-by-turn in-lot navigation.
            </p>
            <p className="mt-4 text-sm text-foreground">UIUC Keywords AI Hackathon 2026</p>
            <Links links={[{ label: "Devpost", url: "https://devpost.com/software/parkpal-8x6pgk" }]} />
          </Tile>
        </FadeIn>

        <FadeIn delay={240} className="md:col-span-3">
          <Tile className="h-full p-7">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">Neurovision</h3>
            <p className="text-sm text-muted-foreground">Medical AI diagnostic platform</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              CNN-based early-stage Alzheimer's detection from MRI scans at 92% accuracy, with a HIPAA-compliant pipeline for medical imaging.
            </p>
            <p className="mt-4 text-sm text-muted-foreground/70">TensorFlow · Python · Medical Imaging</p>
          </Tile>
        </FadeIn>

        <FadeIn delay={300} className="md:col-span-3">
          <Tile className="h-full p-7">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">Agricare</h3>
            <p className="text-sm text-muted-foreground">Agricultural disease detection</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Computer vision app for crop disease identification with treatment recommendations. Custom CNN with OpenCV for real-time analysis.
            </p>
            <p className="mt-4 text-sm text-muted-foreground/70">OpenCV · CNN · Mobile</p>
          </Tile>
        </FadeIn>
      </div>
    </section>
  );
};

export default Projects;
