import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Involvement from "@/components/Involvement";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Experience />
        <Projects />
        <Involvement />
        <Blog />
        <Contact />
      </main>
    </div>
  );
};

export default Index;
