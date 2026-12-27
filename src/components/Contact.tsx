import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import ArrowField from "./ArrowField";

const links = [
  { label: "LinkedIn", href: "https://linkedin.com/in/shrishanth" },
  { label: "GitHub", href: "https://github.com/shrishantrh" },
  { label: "Resume", href: "/resume.pdf" },
];

const Contact = () => {
  return (
    <section id="contact" className="border-t border-border">
      {/* The arrow field climbs behind the send-off; it fades out at the top so the page shows through */}
      <div className="relative overflow-hidden">
        <ArrowField />
        <div className="container-narrow relative z-10 pt-20 md:pt-28 pb-40 md:pb-56">
          <FadeIn>
            <Eyebrow n="06" className="mb-10">
              Contact
            </Eyebrow>
          </FadeIn>
          <div>
            <div>
              <FadeIn>
                <p className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground max-w-2xl">
                  Let's talk about tech, healthcare, or whatever you're building.
                </p>
              </FadeIn>
              <FadeIn delay={80}>
                <a
                  href="mailto:shatt@illinois.edu"
                  className="mt-8 inline-block text-xl md:text-2xl text-muted-foreground underline decoration-border underline-offset-8 transition-colors duration-300 hover:text-foreground hover:decoration-foreground"
                >
                  shatt@illinois.edu
                </a>
              </FadeIn>
              <FadeIn delay={140}>
                <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arrow-link text-sm font-medium text-muted-foreground hover:text-foreground"
                    >
                      {l.label}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>

      <footer className="container-narrow py-6 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Shrishant Hattarki</span>
        <span>Champaign, IL</span>
      </footer>
    </section>
  );
};

export default Contact;
