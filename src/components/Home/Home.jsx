import About from "../../pages/About/About";
import Contact from "../../pages/Contact/Contact";
import Projects from "../../pages/Projects/Projects";
import Skills from "../../pages/Skills/Skills";
import HeroSection from "../HeroSection/HeroSection";


export default function Home() {
  return (
    <div>
     <section id="Home" className="min-h-screen">
    <HeroSection></HeroSection>
      </section>

      <section id="about" className="min-h-screen">
     <About></About>
      </section>

      <section id="skills" className="min-h-screen">
       <Skills></Skills>
      </section>
      <section id="projects" className="min-h-screen">
       <Projects></Projects>
      </section>
       <section id="contact" className="min-h-screen">
      <Contact></Contact>
      </section>


      {/* And so on for projects, contact */}
    </div>
  );
}

 
