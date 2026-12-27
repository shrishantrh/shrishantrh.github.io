import { ArrowUpRight } from "lucide-react";
import ArrowField from "./ArrowField";

const links = [
  { label: "Email", href: "mailto:shatt@illinois.edu" },
  { label: "LinkedIn", href: "https://linkedin.com/in/shrishanth" },
  { label: "GitHub", href: "https://github.com/shrishantrh" },
  { label: "Resume", href: "/resume.pdf" },
];

const Contact = () => (
  <section id="contact" className="relative overflow-hidden">
    <ArrowField />
    {/* keeps the text clear of the arrow streams; the field shows fully below it */}
    <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-background via-background/85 to-transparent pointer-events-none" />
    <div className="relative z-10 mx-auto max-w-2xl px-6 pt-16 md:pt-20 pb-48 md:pb-64">
      <h2 className="text-sm font-medium text-muted-foreground mb-8">Contact</h2>
      <p className="text-[17px] leading-[1.7] text-foreground/90">
        I'm always open to new opportunities, collaborations, or just talking about tech and healthcare.
      </p>
      <a href="mailto:shatt@illinois.edu" className="mt-4 inline-block text-[17px] link">
        shatt@illinois.edu
      </a>
      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.label === "Email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="arrow-link text-sm text-muted-foreground hover:text-foreground"
          >
            {l.label}
            <ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </div>
    <footer className="relative z-10 mx-auto max-w-2xl px-6 py-6 text-xs text-muted-foreground">
      © {new Date().getFullYear()} Shrishant Hattarki
    </footer>
  </section>
);

export default Contact;
