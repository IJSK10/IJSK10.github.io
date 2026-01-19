import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Education from "@/components/education"; // Moved up
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Publications from "@/components/publications";
import Skills from "@/components/skills";
import Contact from "@/components/contact";

export default function Home() {
  return (
    // Force the whole page to have the Navy background
    <main className="min-h-screen bg-navy-900 text-slate-300 selection:bg-neon selection:text-navy-900">
      <Navbar />
      
      <Hero />
      
      {/* Main Container */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col gap-32 pb-24">
        
        <section id="about" className="scroll-mt-24">
          <About />
        </section>

        <section id="education" className="scroll-mt-24">
          <Education />
        </section>

        <section id="experience" className="scroll-mt-24">
          <Experience />
        </section>

        <section id="projects" className="scroll-mt-24">
          <Projects />
        </section>

        <section id="publications" className="scroll-mt-24">
           <Publications />
        </section>

        <section id="skills" className="scroll-mt-24">
          <Skills />
        </section>

        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
        
      </div>
    </main>
  );
}