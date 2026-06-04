'use client';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { useLanguage } from '@/app/components/i18n/LanguageProvider';

type ExperienceData = {
  role: string;
  title: string;
  dates: string;
  description: string;
  imageSrc: string;
};

type ParcoursEntry = {
  year: string;
  left: ExperienceData;
  right: ExperienceData;
};

type ExperienceCardProps = ExperienceData & {
  reflectClassName?: string;
};

const PARCOURS_LIST_FR: ParcoursEntry[] = [
  {
    year: "2024-26",
    left: { role: "MISE EN PRATIQUE PROFESSIONNELLE", title: "ZE-COM", dates: "2024-2026", description: "En alternance à Fleury-les-Aubrais, je transforme des besoins réels en sites et outils web : PHP, WordPress, SEO, WooCommerce, chat en direct, gestionnaire de congés en Next.js et projets internes.", imageSrc: "/images/parcours/images/zecom.webp" },
    right: { role: "CADRE DE COMPÉTENCES", title: "IUT DIJON", dates: "2024-2026", description: "En BUT3 MMI DWDI, je relie mes projets aux compétences Développer, Concevoir, Entreprendre, Exprimer et Comprendre, avec des preuves concrètes et du recul critique.", imageSrc: "/images/parcours/images/iutdijon.svg" }
  },
  {
    year: "2023",
    left: { role: "CULTURE SYSTÈME ET SÉCURITÉ", title: "GENDARMERIE NATIONALE", dates: "2023", description: "Ce stage m'a confronté à des environnements techniques exigeants : Ubiquiti, serveur RTMP, virtualisation, LimeSurvey et supports cyber. Il nourrit aujourd'hui ma manière de penser sécurité et déploiement.", imageSrc: "/images/parcours/images/gendarmerie.webp" },
    right: { role: "BASE TECHNIQUE", title: "LYCÉE SAINT JACQUES JOIGNY", dates: "2020-2023", description: "Le Bac Pro SN - RISC m'a donné les bases réseaux, systèmes et maintenance. Cette culture infrastructure m'aide à développer des projets web plus réalistes et mieux préparés à la mise en ligne.", imageSrc: "/images/parcours/images/saint-jacques.webp" }
  },
  {
    year: "2021-22",
    left: { role: "MÉTHODE ET TESTS", title: "LYCÉE SAINT JACQUES JOIGNY", dates: "2022", description: "Avec Proxmox, pfSense, Debian, un serveur SIP et des téléphones IP, j'ai appris à documenter, tester et mesurer l'impact d'une configuration sur un service réel.", imageSrc: "/images/parcours/images/saint-jacques.webp" },
    right: { role: "PREMIER TERRAIN PRO", title: "CONSEIL DÉPARTEMENTAL DE L'YONNE", dates: "2021", description: "Configuration de switches, montage de postes, installation système et tests : cette première expérience m'a appris la rigueur professionnelle et le lien entre matériel, réseau et usage.", imageSrc: "/images/parcours/images/conseil-departemental-de-l-yonne.png" }
  }
];

const PARCOURS_LIST_EN: ParcoursEntry[] = [
  {
    year: "2024-26",
    left: {
      role: "PROFESSIONAL PRACTICE",
      title: "ZE-COM",
      dates: "2024-2026",
      description: "During my work-study in Fleury-les-Aubrais, I turn real needs into websites and web tools: PHP, WordPress, SEO, WooCommerce, live chat, a Next.js leave manager, and internal projects.",
      imageSrc: "/images/parcours/images/zecom.webp",
    },
    right: {
      role: "SKILLS FRAMEWORK",
      title: "IUT DIJON",
      dates: "2024-2026",
      description: "In the MMI DWDI track, I connect my projects to Develop, Design, Undertake, Express, and Understand skills, with concrete proof and critical reflection.",
      imageSrc: "/images/parcours/images/iutdijon.svg",
    },
  },
  {
    year: "2023",
    left: {
      role: "SYSTEM AND SECURITY CULTURE",
      title: "FRENCH NATIONAL GENDARMERIE",
      dates: "2023",
      description: "This internship exposed me to demanding technical environments: Ubiquiti, RTMP server setup, virtualization, LimeSurvey, and cybersecurity materials. It still shapes how I think about security and deployment.",
      imageSrc: "/images/parcours/images/gendarmerie.webp",
    },
    right: {
      role: "TECHNICAL FOUNDATION",
      title: "SAINT JACQUES HIGH SCHOOL JOIGNY",
      dates: "2020-2023",
      description: "The SN-RISC diploma gave me foundations in networks, systems, and maintenance. This infrastructure culture helps me build web projects that are more realistic and deployment-ready.",
      imageSrc: "/images/parcours/images/saint-jacques.webp",
    },
  },
  {
    year: "2021-22",
    left: {
      role: "METHOD AND TESTING",
      title: "SAINT JACQUES HIGH SCHOOL JOIGNY",
      dates: "2022",
      description: "With Proxmox, pfSense, Debian, a SIP server, and IP phones, I learned to document, test, and measure the impact of configuration choices on a real service.",
      imageSrc: "/images/parcours/images/saint-jacques.webp",
    },
    right: {
      role: "FIRST PROFESSIONAL FIELDWORK",
      title: "YONNE DEPARTMENTAL COUNCIL",
      dates: "2021",
      description: "Switch configuration, workstation assembly, system installation, and tests: this first field experience taught me professional rigor and the link between hardware, networks, and use.",
      imageSrc: "/images/parcours/images/conseil-departemental-de-l-yonne.png",
    },
  },
];

const PARCOURS_TEXT = {
  fr: {
    title: "MA PROGRESSION",
    characterAlt: "Personnage",
  },
  en: {
    title: "MY PROGRESS",
    characterAlt: "Character",
  },
} as const;

const desktopTimeline = [
  { inStart: 0.00, inEnd: 0.15, outStart: 0.25, outEnd: 0.40 },
  { inStart: 0.35, inEnd: 0.50, outStart: 0.60, outEnd: 0.75 },
  { inStart: 0.70, inEnd: 0.85, outStart: 0.95, outEnd: 1.00 },
];

const mobileTimeline = [
  { inStart: 0.00, inEnd: 0.06, outStart: 0.10, outEnd: 0.16 }, // L1
  { inStart: 0.16, inEnd: 0.22, outStart: 0.28, outEnd: 0.34 }, // R1
  { inStart: 0.34, inEnd: 0.40, outStart: 0.44, outEnd: 0.50 }, // L2
  { inStart: 0.50, inEnd: 0.56, outStart: 0.62, outEnd: 0.68 }, // R2
  { inStart: 0.68, inEnd: 0.74, outStart: 0.78, outEnd: 0.84 }, // L3
  { inStart: 0.84, inEnd: 0.90, outStart: 0.96, outEnd: 1.00 }, // R3
];

const ExperienceCard = ({ role, title, dates, description, imageSrc, reflectClassName = 'glass-reflect-border-alt' }: ExperienceCardProps) => {
  return (
    <article className={`glass-panel-up ${reflectClassName} w-[85vw] sm:w-[360px] lg:w-[clamp(270px,27vw,460px)] rounded-3xl p-5 lg:p-[clamp(1rem,1.6vw,1.75rem)] flex flex-col items-center pointer-events-auto shadow-none !shadow-none`}>
      <h3 className="text-lg lg:text-[clamp(1rem,1.4vw,1.5rem)] font-black text-primary uppercase mb-3 lg:mb-4 tracking-wider text-center leading-none">
        {role}
      </h3>
      <div className="w-full h-[140px] lg:h-[clamp(150px,14vw,250px)] bg-background/40 rounded-xl mb-4 relative overflow-hidden border border-[rgb(var(--c2))]/5 shadow-inner">
        <Image src={imageSrc} alt={title} fill className="object-contain" />
      </div>
      <h4 className="text-md lg:text-[clamp(0.95rem,1.2vw,1.35rem)] font-black text-foreground uppercase text-center leading-tight mb-1">
        {title}
      </h4>
      <span className="glass-base px-3 py-1 text-[10px] lg:text-[clamp(0.62rem,0.8vw,0.82rem)] text-primary mb-3 font-bold tracking-widest rounded-full border border-[rgb(var(--c2))]/10">
        {dates}
      </span>
      <p className="text-[10px] lg:text-[clamp(0.65rem,0.9vw,0.82rem)] text-muted-foreground text-center leading-snug font-medium line-clamp-4 lg:line-clamp-5" style={{ fontFamily: 'var(--font-alt)' }}>
        {description}
      </p>
    </article>
  );
};

export default function Parcours() {
  const { isEn } = useLanguage();
  const parcoursList = isEn ? PARCOURS_LIST_EN : PARCOURS_LIST_FR;
  const text = isEn ? PARCOURS_TEXT.en : PARCOURS_TEXT.fr;
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  const leftCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rightCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const yearsRef = useRef<(HTMLHeadingElement | null)[]>([]);

  const mobileLeftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileRightRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetProgressDesktop = useRef(0);
  const currentProgressDesktop = useRef(0);
  const targetProgressMobile = useRef(0);
  const currentProgressMobile = useRef(0);
  const isVisibleRef = useRef(false);

  const lerpFactor = 0.06;

  useEffect(() => {
    const handleScroll = () => {
      const w = window.innerWidth;
      if (w < 1024 && mobileContainerRef.current) {
        const sectionTop = mobileContainerRef.current.offsetTop;
        const scrollPos = window.scrollY - sectionTop;
        const maxScroll = Math.max(1, mobileContainerRef.current.scrollHeight - window.innerHeight);
        targetProgressMobile.current = Math.max(0, Math.min(1, scrollPos / maxScroll));
      } else if (w >= 1024 && containerRef.current) {
        const sectionTop = containerRef.current.offsetTop;
        const scrollPos = window.scrollY - sectionTop;
        const maxScroll = Math.max(1, containerRef.current.scrollHeight - window.innerHeight);
        targetProgressDesktop.current = Math.max(0, Math.min(1, scrollPos / maxScroll));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [parcoursList]);

  useEffect(() => {
    const video = videoRef.current;
    const mobileVideo = mobileVideoRef.current;

    const renderFrame = () => {
      // Skip animation quand hors viewport pour économiser le CPU
      if (!isVisibleRef.current) {
        animationFrameRef.current = requestAnimationFrame(renderFrame);
        return;
      }

      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        currentProgressMobile.current += (targetProgressMobile.current - currentProgressMobile.current) * lerpFactor;
        const p = currentProgressMobile.current;

        if (mobileVideo && mobileVideo.duration) mobileVideo.currentTime = mobileVideo.duration * Math.max(0, Math.min(1, p));

        // Animate Mobile
        parcoursList.forEach((_, i) => {
          const leftEl = mobileLeftRefs.current[i];
          const rightEl = mobileRightRefs.current[i];

          if (leftEl) {
            const timing = mobileTimeline[i * 2]; // 0, 2, 4
            const tIn = Math.max(0, Math.min(1, (p - timing.inStart) / (timing.inEnd - timing.inStart)));
            const tOut = Math.max(0, Math.min(1, (p - timing.outStart) / (timing.outEnd - timing.outStart)));

            let opacity = 0;
            let tx = 0;
            let ty = 0;

            if (tIn < 1) {
              const ease = 1 - Math.pow(1 - tIn, 3);
              opacity = ease;
              tx = 20 * (1 - ease); // Slides in from slightly right
              ty = 20 * (1 - ease);
            } else if (tOut > 0) {
              const ease = Math.pow(tOut, 3);
              opacity = 1 - ease;
              tx = -100 * ease; // EXITS by sliding Left
              ty = 0;
            } else {
              opacity = 1;
              tx = 0; ty = 0;
            }

            leftEl.style.opacity = `${opacity}`;
            leftEl.style.transform = `translate(${tx}vw, ${ty}vh)`;
            leftEl.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
          }

          if (rightEl) {
            const timing = mobileTimeline[i * 2 + 1]; // 1, 3, 5
            const tIn = Math.max(0, Math.min(1, (p - timing.inStart) / (timing.inEnd - timing.inStart)));
            const tOut = Math.max(0, Math.min(1, (p - timing.outStart) / (timing.outEnd - timing.outStart)));

            let opacity = 0;
            let tx = 0;
            let ty = 0;

            if (tIn < 1) {
              const ease = 1 - Math.pow(1 - tIn, 3);
              opacity = ease;
              tx = -20 * (1 - ease); // Slides in from slightly left
              ty = 20 * (1 - ease);
            } else if (tOut > 0) {
              const ease = Math.pow(tOut, 3);
              opacity = 1 - ease;
              tx = 0;
              ty = -100 * ease; // EXITS by sliding Up
            } else {
              opacity = 1;
              tx = 0; ty = 0;
            }

            rightEl.style.opacity = `${opacity}`;
            rightEl.style.transform = `translate(${tx}vw, ${ty}vh)`;
            rightEl.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
          }
        });

      } else {
        currentProgressDesktop.current += (targetProgressDesktop.current - currentProgressDesktop.current) * lerpFactor;
        const p = currentProgressDesktop.current;

        if (video && video.duration) video.currentTime = video.duration * Math.max(0, Math.min(1, p));

        desktopTimeline.forEach((timing, i) => {
          const left = leftCardsRef.current[i];
          const right = rightCardsRef.current[i];
          const yearText = yearsRef.current[i];
          if (!left || !right || !yearText) return;

          const tIn = Math.max(0, Math.min(1, (p - timing.inStart) / (timing.inEnd - timing.inStart)));
          const tOut = Math.max(0, Math.min(1, (p - timing.outStart) / (timing.outEnd - timing.outStart)));

          let opacity = 0;
          let lx = 0, ly = 0, lr = 0;
          let rx = 0, ry = 0, rr = 0;
          let yy = 0, ys = 1;

          const xOffset = 30;
          const yOffset = 60;

          if (tIn < 1) {
            const ease = 1 - Math.pow(1 - tIn, 3);
            opacity = ease;
            lx = xOffset * (1 - ease); ly = yOffset * (1 - ease); lr = 20 * (1 - ease);
            rx = -xOffset * (1 - ease); ry = yOffset * (1 - ease); rr = -20 * (1 - ease);
            yy = 40 * (1 - ease); ys = 0.6 + 0.4 * ease;
          } else if (tOut > 0) {
            const ease = Math.pow(tOut, 3);
            opacity = 1 - ease;
            lx = -xOffset * ease; ly = -yOffset * ease; lr = -20 * ease;
            rx = xOffset * ease; ry = -yOffset * ease; rr = 20 * ease;
            yy = -50 * ease; ys = 1 - 0.2 * ease;
          } else {
            opacity = 1;
          }

          left.style.opacity = `${opacity}`;
          left.style.transform = `translate(${lx}vw, ${ly}vh) rotate(${lr}deg)`;
          left.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';

          right.style.opacity = `${opacity}`;
          right.style.transform = `translate(${rx}vw, ${ry}vh) rotate(${rr}deg)`;
          right.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';

          yearText.style.opacity = `${opacity}`;
          yearText.style.transform = `translateY(${yy}vh) scale(${ys})`;
        });
      }

      animationFrameRef.current = requestAnimationFrame(renderFrame);
    };

    animationFrameRef.current = requestAnimationFrame(renderFrame);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [parcoursList]);

  // Pause le RAF quand la section est hors viewport pour économiser le CPU
  useEffect(() => {
    const sectionEl = containerRef.current ?? mobileContainerRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0 },
    );
    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-background">
      <div ref={mobileContainerRef} className="relative h-[900vh] lg:hidden">
        <div className="sticky top-0 h-screen overflow-hidden">
          <video ref={mobileVideoRef} muted playsInline preload="metadata" poster="/images/parcours/video/parcours-poster.webp" className="absolute inset-0 h-full w-full object-cover opacity-55">
            <source src="/images/parcours/video/parcours.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-background/55" />
          {/* Gradient top – fondu vers bg */}
          <div className="absolute inset-x-0 top-0 h-64 z-50 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgb(11, 12, 24) 0%, rgb(11, 12, 24) 15%, transparent 100%)' }} />
          {/* Gradient bottom – fondu vers bg */}
          <div className="absolute inset-x-0 bottom-0 h-64 z-50 pointer-events-none" style={{ background: 'linear-gradient(to top, rgb(11, 12, 24) 0%, rgb(11, 12, 24) 15%, transparent 100%)' }} />

          <div className="relative z-10 flex h-full flex-col px-4 pb-10 pt-20">
            <h1
              className="text-[36px] font-black uppercase text-center tracking-normal text-[rgb(var(--c2))]/35 mix-blend-plus-lighter"
              style={{ WebkitTextStroke: '1px rgba(var(--c2),0.2)' }}
            >
              {text.title}
            </h1>

            <div className="mt-2 flex flex-1 items-center justify-center relative w-full overflow-hidden">
              {parcoursList.map((data, index) => (
                <React.Fragment key={index}>
                  {/* LEFT ENTRY */}
                  <div
                    ref={el => { mobileLeftRefs.current[index] = el; }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-20 will-change-transform opacity-0"
                  >
                    <ExperienceCard {...data.left} />
                    <h2
                      className="text-[52px] font-black mt-4 leading-none text-[rgb(var(--c2))]/35 mix-blend-plus-lighter"
                      style={{ WebkitTextStroke: '1px rgba(var(--c2),0.2)' }}
                    >
                      {data.year}
                    </h2>
                  </div>

                  {/* RIGHT ENTRY */}
                  <div
                    ref={el => { mobileRightRefs.current[index] = el; }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-20 will-change-transform opacity-0"
                  >
                    <ExperienceCard {...data.right} />
                    <h2
                      className="text-[52px] font-black mt-4 leading-none text-[rgb(var(--c2))]/35 mix-blend-plus-lighter"
                      style={{ WebkitTextStroke: '1px rgba(var(--c2),0.2)' }}
                    >
                      {data.year}
                    </h2>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="relative hidden h-[800vh] w-full lg:block">
        <div className="sticky top-0 flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden">
          <video ref={videoRef} muted playsInline preload="metadata" poster="/images/parcours/video/parcours-poster.webp" className="absolute inset-0 h-full w-full object-cover z-0 opacity-60">
            <source src="/images/parcours/video/parcours.mp4" type="video/mp4" />
          </video>
          {/* Gradient top – fondu vers bg */}
          <div className="absolute inset-x-0 top-0 h-72 z-50 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgb(11, 12, 24) 0%, rgb(11, 12, 24) 15%, transparent 100%)' }} />
          {/* Gradient bottom – fondu vers bg */}
          <div className="absolute inset-x-0 bottom-0 h-72 z-50 pointer-events-none" style={{ background: 'linear-gradient(to top, rgb(11, 12, 24) 0%, rgb(11, 12, 24) 15%, transparent 100%)' }} />

          <h1
            className="absolute left-1/2 top-[10%] z-10 w-full -translate-x-1/2 text-center text-[clamp(3.9rem,6.2vw,6.1rem)] font-black uppercase tracking-normal text-[rgb(var(--c2))]/30 mix-blend-plus-lighter"
            style={{ WebkitTextStroke: '1px rgba(var(--c2),0.2)' }}
          >
            {text.title}
          </h1>

          <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center">
            {parcoursList.map((data, index) => (
              <div key={index} className="absolute top-[26%] 2xl:top-[24%] left-1/2 -translate-x-1/2 w-[min(96vw,2000px)] flex flex-row items-center justify-center gap-[clamp(1.5rem,4vw,5rem)] px-[clamp(1rem,2.5vw,3rem)]">
                <div ref={el => { leftCardsRef.current[index] = el; }} className="will-change-transform transform-gpu opacity-0 z-30">
                  <ExperienceCard {...data.left} reflectClassName="glass-reflect-border" />
                </div>

                <h2
                  ref={el => { yearsRef.current[index] = el; }}
                  className="text-[clamp(4.6rem,9vw,11.2rem)] font-black leading-none shrink-0 opacity-0 will-change-transform tracking-normal text-[rgb(var(--c2))]/30 mix-blend-plus-lighter drop-shadow-2xl z-20"
                  style={{ WebkitTextStroke: '1px rgba(var(--c2),0.2)' }}
                >
                  {data.year}
                </h2>

                <div ref={el => { rightCardsRef.current[index] = el; }} className="will-change-transform transform-gpu opacity-0 z-30">
                  <ExperienceCard {...data.right} />
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-0 left-1/2 z-40 h-[clamp(280px,28vw,520px)] w-[clamp(320px,30vw,620px)] -translate-x-1/2 pointer-events-none">
            <Image
              src="/images/parcours/images/alter-io-dos-puissance.webp"
              alt={text.characterAlt}
              fill
              className="object-contain object-bottom drop-shadow(var(--glass-shadow-1))"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
