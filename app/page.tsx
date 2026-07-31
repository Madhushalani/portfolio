import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import Extracurricular from "@/components/Extracurricular";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main className="relative md:pl-6 lg:pl-10">
      <Navbar />
      <Hero />
      <SectionDivider label="01 / About" />
      <About />
      <SectionDivider label="02 / Skills" />
      <Skills />
      <SectionDivider label="03 / Experience" />
      <Experience />
      <SectionDivider label="04 / Projects" />
      <Projects />
      <SectionDivider label="05 / Education" />
      <Education />
      <Languages />
      <SectionDivider label="06 / Beyond" />
      <Extracurricular />
      <SectionDivider label="07 / Contact" />
      <Contact />
      <Footer />
    </main>
  );
}
