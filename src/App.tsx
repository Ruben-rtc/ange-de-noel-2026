import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingNav } from './components/FloatingNav';
import { HeroStoryStage } from './components/HeroStoryStage';
import { AngelAtelierSection } from './components/AngelAtelierSection';
import type { MemberId } from './config/family';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isPastHero, setIsPastHero] = useState(false);
  const [currentMemberId, setCurrentMemberId] = useState<MemberId | null>(null);
  const [revealedAngelId, setRevealedAngelId] = useState<MemberId | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    const updateScroll = () => {
      setIsPastHero(window.scrollY > window.innerHeight * 0.72);
      ScrollTrigger.update();
    };

    lenis.on('scroll', updateScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    updateScroll();

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-[100svh] bg-white text-[#0E1217]">
      <FloatingNav
        currentMemberId={currentMemberId}
        isPastHero={isPastHero}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroStoryStage onStartJourney={() => scrollToSection('atelier')} />

        <AngelAtelierSection
          currentMemberId={currentMemberId}
          revealedAngelId={revealedAngelId}
          onUnlocked={(memberId, angelId) => {
            setCurrentMemberId(memberId);
            setRevealedAngelId(angelId);
          }}
          onLock={() => {
            setCurrentMemberId(null);
            setRevealedAngelId(null);
          }}
        />
      </main>
    </div>
  );
}
