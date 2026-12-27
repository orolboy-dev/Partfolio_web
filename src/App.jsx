import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsStack from "./components/ProjectsStack";
import DrumGallery from "./components/DrumGallery";
import LogoMarquee from "./components/LogoMarquee";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState("uz");

  useEffect(() => {
    document.documentElement.lang = lang;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  return (
    <div className="min-h-screen w-full bg-[#F7F7F5] text-[#0F3D2E] overflow-x-clip">
      <Navbar lang={lang} setLang={setLang} />

      <main>
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsStack lang={lang} />
        <DrumGallery />
        <LogoMarquee />
        <ServicesSection lang={lang} />
      </main>
      <ContactSection />
      <Footer lang={lang} />
    </div>
  );
}
