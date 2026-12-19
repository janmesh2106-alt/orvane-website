import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { StageArrival } from './components/StageArrival';
import { StageProblem } from './components/StageProblem';
import { StageTransformation } from './components/StageTransformation';
import { StageCapabilities } from './components/StageCapabilities';
import { StageWork } from './components/StageWork';
import { StageApproach } from './components/StageApproach';
import { StageEnding } from './components/StageEnding';

const SECTION_IDS = ['home', 'problem', 'transformation', 'capabilities', 'work', 'approach', 'contact'];

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('home');

  useEffect(() => {
    const mapSectionToNav = (id: string): string => {
      if (id === 'problem' || id === 'transformation') return 'capabilities';
      return id;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(mapSectionToNav(visible[0].target.id));
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F5F5]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#EF4937] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#F5F5F5]"
      >
        Skip to content
      </a>

      <Header activeSection={activeNav} />

      <main>
        <StageArrival />
        <StageProblem />
        <StageTransformation />
        <StageCapabilities />
        <StageWork />
        <StageApproach />
        <StageEnding />
      </main>
    </div>
  );
}
