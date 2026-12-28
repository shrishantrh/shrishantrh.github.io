import FadeIn from "./FadeIn";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className="mx-auto max-w-2xl px-6 py-20 md:py-28">
    <FadeIn>
      <h2 className="label mb-10 pb-3 border-b border-border">{title}</h2>
    </FadeIn>
    {children}
  </section>
);

export default Section;
