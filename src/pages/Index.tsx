import Hero from "@/components/heroes";
import About from "@/components/About";
import MathBand from "@/components/MathBand";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Involvement from "@/components/Involvement";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";
import Ambient from "@/components/Ambient";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Ambient />
      <Navigation />
      <main>
        <Hero />
        <About />
        <MathBand />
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
