import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndInterests } from './components/AboutAndInterests';
import { Education } from './components/Education';
import { ResearchExperience } from './components/ResearchExperience';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { ActivitiesAndHonors } from './components/ActivitiesAndHonors';
import { SkillsAndLanguages } from './components/SkillsAndLanguages';
import { WritingSection } from './components/WritingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const ids = PORTFOLIO.allSections.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowTopButton(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDownloadCv = () => {
    if (PORTFOLIO.cv.isUploaded) {
      const link = document.createElement('a');
      link.href = PORTFOLIO.cv.url;
      link.download = PORTFOLIO.cv.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setCvModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <Hero onDownloadCv={handleDownloadCv} />
        <AboutAndInterests />
        <Education />
        <ResearchExperience />
        <ExperienceSection />
        <ActivitiesAndHonors />
        <SkillsAndLanguages />
        <GallerySection />
        <WritingSection />
        <ContactSection onDownloadCv={handleDownloadCv} />
      </main>

      <Footer />

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />

      {showTopButton && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-md bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-[0_4px_12px_rgba(37,99,235,0.3)] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
