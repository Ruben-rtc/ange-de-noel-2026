import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { FAMILY_MEMBERS, GIFT_BUDGET } from '../config/family';

gsap.registerPlugin(ScrollTrigger);

interface HeroStoryStageProps {
  onStartJourney: () => void;
}

export function HeroStoryStage({ onStartJourney }: HeroStoryStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  // Garantit la lecture automatique immédiate sur Chrome, Safari iOS et Android
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const tryPlay = () => {
      video.muted = true;
      if (video.paused) {
        video.play().catch(() => undefined);
      }
    };

    tryPlay();
    const interval = window.setInterval(() => {
      if (video.paused && video.readyState >= 2) {
        video.play().catch(() => undefined);
      }
    }, 800);

    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('loadeddata', tryPlay);
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    window.addEventListener('pointerdown', tryPlay, { once: true, passive: true });

    return () => {
      window.clearInterval(interval);
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('loadeddata', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
    };
  }, []);

  // Transition fluide vidéo plein écran -> blanc pur au scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );

      if (sectionRef.current && videoWrapRef.current && textRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        tl.to(
          videoWrapRef.current,
          {
            scale: 0.92,
            borderRadius: '28px',
            ease: 'none',
          },
          0
        ).to(
          textRef.current,
          {
            yPercent: -12,
            opacity: 0,
            ease: 'none',
          },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-white"
    >
      <div
        ref={videoWrapRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#04070D]"
      >
        {/* Sur desktop large, garde la vidéo 1080x1920 nette sans la zoomer à l'excès ; plein écran natif sur mobile */}
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}videos/hero-aurora-user.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center [image-rendering:auto] sm:max-w-[540px]"
          style={{ filter: 'contrast(1.04) saturate(1.06)' }}
        />

        {/* Fondu très subtil uniquement en haut et en bas pour la lisibilité du texte sans voiler les aurores */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/32" />

        {/* Contenu ultra minimaliste */}
        <div
          ref={textRef}
          className="absolute inset-0 z-10 mx-auto flex max-w-md flex-col items-center justify-between px-6 pt-24 pb-10 text-center text-white"
        >
          <p className="hero-stagger text-[12px] font-medium text-white/85">
            27 décembre 2026
          </p>

          <div className="flex flex-col items-center">
            <h1 className="hero-stagger font-display-grotesk text-[2.7rem] leading-[1.03] font-light text-white sm:text-6xl">
              Les Anges de <span className="font-bold">Noël.</span>
            </h1>

            <p className="hero-stagger mt-5 max-w-[320px] text-[16px] leading-relaxed font-medium text-white/90 sm:text-[18px]">
              {FAMILY_MEMBERS.map((m) => m.name).join(' · ')}
            </p>

            <p className="hero-stagger mt-2.5 text-[13px] font-medium text-white/75">
              {GIFT_BUDGET.label}
            </p>

            <button
              type="button"
              onClick={onStartJourney}
              className="hero-stagger mt-8 rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold tracking-[-0.01em] text-[#0E1217] shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition hover:bg-white/92 active:scale-[0.97]"
            >
              Découvrir mon Ange
            </button>
          </div>

          <button
            type="button"
            onClick={onStartJourney}
            aria-label="Défiler vers le code PIN"
            className="hero-stagger flex flex-col items-center gap-1 text-white/70 transition hover:text-white"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
