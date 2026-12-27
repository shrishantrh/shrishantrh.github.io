import FadeIn from "./FadeIn";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className="mx-auto max-w-2xl px-6 py-16 md:py-20">
    <FadeIn>
      <h2 className="text-sm font-medium text-muted-foreground mb-8">{title}</h2>
    </FadeIn>
    {children}
  </section>
);

export default Section;
