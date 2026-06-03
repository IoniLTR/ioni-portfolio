// src/app/components/sections/Header.tsx
"use client";

import React, { useState, useEffect, createContext, useContext, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useSpring,
  useTransform,
  useMotionValue,
  BezierDefinition,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

// --- 1. CONSTANTES & CONFIGURATION ---
const H = 102;
const Y = 38;
const RADIUS = 20;
const CLOSED_TOP_W = 230;
const CLOSED_BOT_W = 101;
const BASE_OPEN_TOP_W = 1022;
const BASE_OPEN_BOT_W = 893;
const BASE_LOGO_EXTRA_W = 164;
const HEADER_SAFE_GAP = 28;
const smoothEase: BezierDefinition = [0.22, 1, 0.36, 1];

const TRANSLATIONS = {
  fr: {
    ABOUT: "A PROPOS",
    LANGUAGES: "STACK",
    PROJECTS: "PROJETS",
    JOURNEY: "PARCOURS",
    MATRIX: "AC",
    CONTACT: "CONTACT",
    MENU_TOGGLE: "Ouvrir le menu",
  },
  en: {
    ABOUT: "ABOUT",
    LANGUAGES: "STACK",
    PROJECTS: "PROJECTS",
    JOURNEY: "CAREER",
    MATRIX: "CLO",
    CONTACT: "CONTACT",
    MENU_TOGGLE: "Toggle menu",
  },
} as const;

type TranslationKey = keyof typeof TRANSLATIONS.fr;

// --- 2. DONNÉES DE NAVIGATION ---
const DESKTOP_LEFT = [
  { href: "#biographie", key: "ABOUT" },
  { href: "#tech", key: "LANGUAGES" },
  { href: "#projets", key: "PROJECTS" }
] as const;

const DESKTOP_RIGHT = [
  { href: "#parcours", key: "JOURNEY" },
  { href: "#competences", key: "MATRIX" }
] as const;

const MOBILE_LINKS = [
  { href: "#biographie", key: "ABOUT", icon: "user" },
  { href: "#projets", key: "PROJECTS", icon: "folder" },
  { href: "#tech", key: "LANGUAGES", icon: "code" },
  { href: "#parcours", key: "JOURNEY", icon: "chart" },
  { href: "#competences", key: "MATRIX", icon: "table" },
  { href: "#contact", key: "CONTACT", icon: "phone" }
] as const;

// --- 3. GESTION DES ICÔNES ---
const ICON_PATHS = {
  user: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
  folder: "M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
  code: "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  chart: "M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z",
  table: "M3 5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V5zm2 0v4h14V5H5zm0 6v3h4v-3H5zm6 0v3h8v-3h-8zm-6 5v3h4v-3H5zm6 0v3h8v-3h-8z",
  phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
};

const RenderIcon = ({ name }: { name: keyof typeof ICON_PATHS }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 sm:w-6 sm:h-6 text-[rgb(var(--c2))]">
    <path d={ICON_PATHS[name]} />
  </svg>
);

const NavContext = createContext<{ hoveredTab: string | null; setHoveredTab: (val: string | null) => void } | null>(null);

// --- 4. COMPOSANT PRINCIPAL HEADER ---
export default function Header() {
  const [windowSize, setWindowSize] = useState({ w: 0, h: 0 });
  const [hoverStates, setHoverStates] = useState({ header: false, logo: false });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const { isEn, setLocale } = useLanguage();

  const t = isEn ? TRANSLATIONS.en : TRANSLATIONS.fr;
  const isMobile = windowSize.w > 0 && windowSize.w < 1024;
  const mwRatio = useMotionValue(1);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const update = () => {
      const w = window.innerWidth;
      setWindowSize({ w, h: window.innerHeight });
      mwRatio.set(Math.max(0.85, Math.min(1.2, w / 1512)));
    };

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll < 10) setIsScrolled(false);
      else if (currentScroll > lastScrollY + 5) setIsScrolled(true);
      else if (currentScroll < lastScrollY - 5) setIsScrolled(false);
      lastScrollY = Math.max(0, currentScroll);
    };

    update();
    handleScroll();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mwRatio]);

  const headerSpring = useSpring(0, { stiffness: 90, damping: 25, mass: 1 });
  const logoSpring = useSpring(0, { stiffness: 120, damping: 20 });

  useEffect(() => {
    headerSpring.set(isMobile ? 0 : hoverStates.header ? 1 : 0);
    logoSpring.set(isMobile ? 0 : hoverStates.logo ? 1 : 0);
  }, [hoverStates, isMobile, headerSpring, logoSpring]);

  useEffect(() => {
    const root = document.documentElement;

    const syncHeaderVars = () => {
      const measuredHeaderHeight = Math.round(headerBarRef.current?.getBoundingClientRect().height ?? H);
      const safeHeaderHeight = measuredHeaderHeight + HEADER_SAFE_GAP;

      root.style.setProperty("--header-height", `${measuredHeaderHeight}px`);
      root.style.setProperty("--header-safe-height", `${safeHeaderHeight}px`);
      root.style.setProperty("--app-available-height", `calc(100dvh - ${safeHeaderHeight}px)`);
    };

    syncHeaderVars();
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncHeaderVars) : null;
    if (resizeObserver && headerBarRef.current) {
      resizeObserver.observe(headerBarRef.current);
    }
    window.addEventListener("resize", syncHeaderVars, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncHeaderVars);
    };
  }, []);

  useEffect(() => {
    const readHeaderSafeHeight = () => {
      const rawValue = window
        .getComputedStyle(document.documentElement)
        .getPropertyValue("--header-safe-height")
        .trim();
      const parsed = Number.parseFloat(rawValue);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : H + HEADER_SAFE_GAP;
    };

    const realignScrollToHash = () => {
      const targetId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      const top = window.scrollY + target.getBoundingClientRect().top - readHeaderSafeHeight();
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    };

    const handleHashChange = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          realignScrollToHash();
        });
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const textOpacity = useTransform(headerSpring, [0, 0.8, 1], [0, 0, 1]);
  const leftX = useTransform(headerSpring, [0, 0.8, 1], [15, 15, 0]);
  const rightX = useTransform(headerSpring, [0, 0.8, 1], [-15, -15, 0]);

  const currentTopW = useTransform([headerSpring, logoSpring, mwRatio], ([h, l, r]: number[]) =>
    isMobile ? CLOSED_TOP_W : CLOSED_TOP_W + (BASE_OPEN_TOP_W * r - CLOSED_TOP_W) * h + (BASE_LOGO_EXTRA_W * r) * l
  );
  const currentBotW = useTransform([headerSpring, logoSpring, mwRatio], ([h, l, r]: number[]) =>
    isMobile ? CLOSED_BOT_W : CLOSED_BOT_W + (BASE_OPEN_BOT_W * r - CLOSED_BOT_W) * h + (BASE_LOGO_EXTRA_W * r) * l
  );

  const pathD = useTransform([currentTopW, currentBotW], ([topW, botW]: number[]) =>
    windowSize.w ? calculatePath(windowSize.w, topW, botW) : ""
  );

  const clipPathStyle = useTransform(pathD, (d) => `path('${d}')`);
  const menuWidth = Math.max(0, windowSize.w - 40);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full ${isMobile && isMenuOpen ? 'h-screen' : 'h-[102px] pointer-events-none'}`}
      onMouseEnter={() => !isMobile && setHoverStates(s => ({ ...s, header: true }))}
      onMouseLeave={() => !isMobile && setHoverStates({ header: false, logo: false })}
    >
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <linearGradient id="glass-edge-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="glass-edge-gradient-mobile" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* --- FLOU DE FOND GLOBAL (LIQUID GLASS SUR TOUTE LA PAGE) --- */}
      <AnimatePresence>
        {isMobile && isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[40] bg-black/10 backdrop-blur-md"
            style={{ WebkitBackdropFilter: "blur(12px)" }}
          />
        )}
      </AnimatePresence>

      {/* 4.1 FOND DESKTOP */}
      <div ref={headerBarRef} className="relative w-full h-[102px] z-50">
        {windowSize.w > 0 && (
          <>
            <svg className="absolute inset-0 pointer-events-none z-0" width={windowSize.w} height={H} viewBox={`0 0 ${windowSize.w} ${H}`} aria-hidden="true">
              <motion.path d={pathD} fill="rgba(0,0,0,0.01)" style={{ filter: "var(--glass-filter-shadow)" }} />
            </svg>
            <motion.div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                clipPath: clipPathStyle,
                backgroundColor: "var(--glass-bg-desktop)",
                backdropFilter: "var(--glass-blur)",
                WebkitBackdropFilter: "var(--glass-blur)"
              }}
            />
            <svg className="absolute inset-0 pointer-events-none z-20" width={windowSize.w} height={H} viewBox={`0 0 ${windowSize.w} ${H}`} aria-hidden="true">
              <motion.path d={pathD} fill="none" stroke="url(#glass-edge-gradient)" strokeWidth="2" />
            </svg>
          </>
        )}

        {/* 4.2 NAVIGATION DESKTOP */}
        <motion.div style={{ width: currentTopW }} className="relative z-30 h-full mx-auto flex justify-center items-center overflow-hidden px-2 pointer-events-none">
          {!isMobile && (
            <div className="flex items-center justify-center w-full h-full pointer-events-auto">
              <NavGroup opacity={textOpacity} x={leftX} side="left">
                {DESKTOP_LEFT.map(link => <NavItem key={link.key} href={link.href}>{t[link.key]}</NavItem>)}
              </NavGroup>
              <a
                href="#"
                className="relative z-20 flex-shrink-0 flex items-center justify-center mx-2 lg:mx-4 xl:mx-8 cursor-pointer group gap-1 h-[102px]"
                onMouseEnter={() => setHoverStates(s => ({ ...s, logo: true }))}
                onMouseLeave={() => setHoverStates(s => ({ ...s, logo: false }))}
              >
                <AnimatedLogoPart isHovered={hoverStates.logo} mainImg="I" revealImg="ONI" margin={4} />
                <AnimatedLogoPart isHovered={hoverStates.logo} mainImg="L" revealImg="TR" margin={-13} />
              </a>
              <NavGroup opacity={textOpacity} x={rightX} side="right">
                {DESKTOP_RIGHT.map(link => <NavItem key={link.key} href={link.href}>{t[link.key]}</NavItem>)}
                <div className="ml-2 xl:ml-4 flex items-center h-[38px]"><LanguageSwitch isEn={isEn} setIsEn={(value) => setLocale(value ? "en" : "fr")} /></div>
              </NavGroup>
            </div>
          )}
        </motion.div>
      </div>

      {/* 4.3 BOUTON MOBILE CENTRAL (RESTE NET) */}
      {isMobile && (
        <div className="absolute top-[51px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] flex items-center justify-center pointer-events-auto">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-16 h-16 flex items-center justify-center relative text-[rgb(var(--c2))]" aria-label={t.MENU_TOGGLE}>
            <motion.svg viewBox="0 0 84 33" className="absolute inset-0 m-auto w-[44px] h-auto" initial={false} animate={{ opacity: !isMenuOpen && !isScrolled ? 1 : 0, rotate: !isMenuOpen && !isScrolled ? 0 : 90, scale: !isMenuOpen && !isScrolled ? 1 : 0.5 }} transition={{ duration: 0.3 }}>
              <path d="M0.000244141 32.9997V19.4118H62.5256L64.0208 23.4118H4.00024V28.9997H66.1086L67.6038 32.9997H0.000244141Z" fill="currentColor" />
              <path d="M23.2948 13.5879V0H78.9501L80.2811 4H27.2948V9.58789H82.1405L83.4706 13.5879H23.2948Z" fill="currentColor" />
            </motion.svg>
            <motion.svg viewBox="0 0 60 59" className="absolute inset-0 m-auto w-[32px] h-[32px]" initial={false} animate={{ opacity: isMenuOpen ? 1 : 0, rotate: isMenuOpen ? 0 : -90, scale: isMenuOpen ? 1 : 0.5 }} transition={{ duration: 0.3 }}>
              <rect x="3.5" y="50.6" width="68.6" height="7.1" transform="rotate(-45 3.5 50.6)" stroke="currentColor" strokeWidth="3" fill="transparent" />
              <rect x="24.3" y="29.8" width="31.3" height="7.1" transform="rotate(-135 24.3 29.8)" stroke="currentColor" strokeWidth="3" fill="transparent" />
              <rect x="52.3" y="56.3" width="31.3" height="7.1" transform="rotate(-135 52.3 56.3)" stroke="currentColor" strokeWidth="3" fill="transparent" />
            </motion.svg>
            <motion.div className="absolute inset-0 w-full h-full flex items-center justify-center" initial={false} animate={{ opacity: !isMenuOpen && isScrolled ? 1 : 0, y: !isMenuOpen && isScrolled ? 0 : 10, scale: !isMenuOpen && isScrolled ? 1 : 0.5 }} transition={{ duration: 0.3 }}>
              <Image src="/images/logos/IL-WHITE.webp" alt="IL Logo" width={56} height={56} className="h-[36px] w-auto object-contain" />
            </motion.div>
          </button>
        </div>
      )}

      {/* 4.4 OVERLAY MOBILE (LA DIV QUI APPARAIT) */}
      <AnimatePresence>
        {isMobile && isMenuOpen && windowSize.w > 0 && windowSize.h > 0 && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="fixed top-0 bottom-0 left-[20px] right-[20px] z-[60] flex flex-col items-center pointer-events-auto"
          >
            {/* Ombre Mobile */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" width={menuWidth} height={windowSize.h} viewBox={`0 0 ${menuWidth} ${windowSize.h}`} preserveAspectRatio="none" aria-hidden="true">
              <path d={calculateMenuPath(menuWidth, windowSize.h)} fill="rgba(0,0,0,0.01)" style={{ filter: "var(--glass-filter-shadow)" }} />
            </svg>

            {/* Corps du menu */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              style={{
                clipPath: `path('${calculateMenuPath(menuWidth, windowSize.h)}')`,
                backgroundColor: "var(--glass-bg-mobile)",
                backdropFilter: "var(--glass-blur)",
                WebkitBackdropFilter: "var(--glass-blur)",
              }}
            />

            {/* Reflet Mobile */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" width={menuWidth} height={windowSize.h} viewBox={`0 0 ${menuWidth} ${windowSize.h}`} preserveAspectRatio="none" aria-hidden="true">
              <path d={calculateMenuPath(menuWidth, windowSize.h)} fill="none" stroke="url(#glass-edge-gradient-mobile)" strokeWidth="2" />
            </svg>

            {/* Contenu (Logo intérieur et liens) */}
            <div className="relative z-30 w-full h-full pt-[160px] sm:pt-[170px] px-6 sm:px-8 flex flex-col">
              <div className="absolute top-[96px] left-0 right-0 flex justify-between items-center px-6 sm:px-8">
                <a href="#" className="flex items-center h-[46px] gap-1 scale-90 sm:scale-100 origin-left">
                  <Image src="/images/logos/I-WHITE.webp" alt="I" width={30} height={30} className="h-full w-auto object-contain opacity-80" />
                  <Image src="/images/logos/L-WHITE.webp" alt="L" width={30} height={30} className="h-full w-auto object-contain -ml-[2px] opacity-80" />
                </a>
                <div className="flex items-center scale-90 sm:scale-100 origin-right">
                  <LanguageSwitch isEn={isEn} setIsEn={(value) => setLocale(value ? "en" : "fr")} isVertical={windowSize.w <= 360} />
                </div>
              </div>
              <div className="flex flex-col w-full mt-4 sm:mt-8">
                {MOBILE_LINKS.map(link => (
                  <MobileLink key={link.key} href={link.href} label={t[link.key as TranslationKey]} icon={<RenderIcon name={link.icon as keyof typeof ICON_PATHS} />} onClick={() => setIsMenuOpen(false)} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// --- 5. SOUS-COMPOSANTS ---

const AnimatedLogoPart = ({ isHovered, mainImg, revealImg, margin }: { isHovered: boolean, mainImg: string, revealImg: string, margin: number }) => (
  <div className="relative flex items-center h-[46px]">
    <Image src={`/images/logos/${mainImg}-WHITE.webp`} alt={mainImg} width={50} height={50} className="w-auto h-full object-contain relative z-20" />
    <motion.div
      className="overflow-hidden flex items-center justify-start relative z-10 h-full"
      animate={{ width: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0, marginLeft: isHovered ? margin : 0 }}
      transition={{ duration: 0.5, ease: smoothEase }}
    >
      <div className="h-full min-w-max flex items-center">
        <Image src={`/images/logos/${revealImg}-WHITE.webp`} alt={revealImg} width={100} height={50} className="w-auto h-full object-contain" />
      </div>
    </motion.div>
  </div>
);

// Switch de langue style Apple iOS
function LanguageSwitch({ isEn, setIsEn, isVertical = false }: { isEn: boolean, setIsEn: (val: boolean) => void, isVertical?: boolean }) {
  const handleSwitchClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsEn(!isEn);
  };

  return (
    <button
      type="button"
      onClick={handleSwitchClick}
      aria-label={isEn ? "Switch to French" : "Switch to English"}
      title={isEn ? "Switch to French" : "Switch to English"}
      className={`relative rounded-full cursor-pointer flex p-1 overflow-hidden transition-all duration-300 ease-out pointer-events-auto active:scale-95 bg-[rgb(var(--c2))]/10 backdrop-blur-md shadow-inner justify-start items-start ${
        isVertical ? "flex-col w-[42px] h-[80px]" : "w-[80px] h-[42px]"
      }`}
    >
      <div className={`absolute inset-0 flex select-none text-[10px] font-semibold text-[rgb(var(--c2))]/60 ${
        isVertical ? "flex-col justify-between items-center py-2.5" : "justify-between items-center px-3"
      }`}>
        <span>FR</span><span>EN</span>
      </div>
      <motion.div
        animate={{ 
          x: isVertical ? 0 : (isEn ? 38 : 0),
          y: isVertical ? (isEn ? 38 : 0) : 0 
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="relative z-10 w-[34px] h-[34px] rounded-full bg-[rgb(var(--c2))] flex items-center justify-center shadow-md origin-top-left"
      >
        <span className="text-[11px] font-bold text-[rgb(var(--c1))]" style={{ fontFamily: "var(--font-alt)" }}>
          {isEn ? "EN" : "FR"}
        </span>
      </motion.div>
    </button>
  );
}

// LIEN MOBILE MODIFIÉ (GLASSMORPHISM / APPLE STYLE)
function MobileLink({ href, label, icon, onClick }: { href: string, label: string, icon: React.ReactNode, onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      // Effet de clic sur toute la zone et ligne de séparation adaptée aux thèmes clairs/sombres
      className="group flex items-center gap-4 sm:gap-6 py-4 sm:py-5 border-b border-[rgb(var(--c2))]/10 w-full last:border-none active:scale-[0.98] transition-all duration-300 ease-out"
    >
      {/* Remplacement du fond C4 par l'effet verre des boutons de projets */}
      <div className="w-[48px] h-[48px] sm:w-[60px] sm:h-[60px] shrink-0 rounded-full flex items-center justify-center border border-[rgb(var(--c2))]/20 bg-[rgb(var(--c2))]/5 backdrop-blur-md shadow-sm transition-all duration-300 group-hover:bg-[rgb(var(--c2))]/10">
        {icon}
      </div>
      <span className="font-bold text-[14px] sm:text-[16px] tracking-[0.1em] sm:tracking-[0.15em] uppercase text-[rgb(var(--c2))] group-hover:opacity-80 transition-opacity">
        {label}
      </span>
    </Link>
  );
}

// Wrapper pour gérer l'état de survol sur la navigation
function NavGroup({ children, opacity, x, side }: { children: React.ReactNode, opacity: MotionValue<number>, x: MotionValue<number>, side: "left" | "right" }) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  return (
    <motion.nav style={{ opacity, x }} className={`flex items-center gap-1 lg:gap-2 xl:gap-4 h-[38px] flex-1 min-w-0 ${side === "left" ? "justify-end" : "justify-start"}`} onMouseLeave={() => setHoveredTab(null)}>
      <div className="flex items-center gap-1 lg:gap-2" style={{ minWidth: "max-content", fontFamily: "var(--font-alt)" }}>
        <NavContext.Provider value={{ hoveredTab, setHoveredTab }}>{children}</NavContext.Provider>
      </div>
    </motion.nav>
  );
}

// Le nouveau lien de navigation avec l'effet "Bouton de Projet" (Bordure, Glass, Scale) + l'animation texte
function NavItem({ href = "#", children }: { href?: string, children: React.ReactNode }) {
  const ctx = useContext(NavContext);
  const isHovered = ctx?.hoveredTab === href;
  const text = typeof children === "string" ? children : "";

  return (
    <Link
      href={href}
      onMouseEnter={() => ctx?.setHoveredTab(href)}
      className="relative px-3 lg:px-4 xl:px-6 py-2 xl:py-2.5 block group isolate outline-none active:scale-95 hover:scale-[1.02] transition-transform duration-300 ease-out"
    >
      <motion.div
        className="absolute inset-0 rounded-full z-[-1] border border-[rgb(var(--c2))]/20 shadow-sm"
        style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.95,
          backgroundColor: isHovered ? "rgba(var(--c2), 0.08)" : "transparent"
        }}
        transition={{ duration: 0.3, ease: smoothEase }}
      />

      <motion.span
        initial="initial"
        animate={isHovered ? "hover" : "initial"}
        variants={{ hover: { transition: { staggerChildren: 0.03 } } }}
        className="relative z-10 font-bold text-[10px] lg:text-[11px] xl:text-[13px] tracking-[0.1em] lg:tracking-[0.15em] xl:tracking-[0.2em] uppercase whitespace-nowrap flex overflow-hidden justify-center items-center"
      >
        {text.split("").map((char, i) => (
          <span key={i} className="relative inline-block h-[1.2em]">
            <motion.span
              variants={{ initial: { y: 0 }, hover: { y: "-100%", transition: { duration: 0.4, ease: smoothEase } } }}
              className="inline-block"
              style={{ color: "rgb(var(--c2))" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
            <motion.span
              variants={{ initial: { y: 0 }, hover: { y: "-100%", transition: { duration: 0.4, ease: smoothEase } } }}
              className="absolute top-full left-0 inline-block"
              style={{ color: "rgb(var(--c2))" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Link>
  );
}

// --- 6. CALCULS MATHÉMATIQUES SVG ---
function calculatePath(W: number, topW: number, botW: number) {
  const cx = W / 2, halfTop = topW / 2, halfBot = botW / 2;
  const t = { x: cx + halfTop, y: Y }, b = { x: cx + halfBot, y: H };
  const dx = b.x - t.x, dy = b.y - t.y;
  const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
  const tan = RADIUS * Math.tan(Math.atan2(Math.abs(dy), Math.abs(dx)) / 2);
  const p1 = { x: t.x + tan, y: Y }, p2 = { x: t.x + ux * tan, y: t.y + uy * tan };
  const p3 = { x: b.x - ux * tan, y: b.y - uy * tan }, p4 = { x: b.x - tan, y: H };
  const m = (v: number) => cx - (v - cx);
  return `M 0 0 L ${W} 0 L ${W} ${Y} L ${p1.x} ${p1.y} Q ${t.x} ${t.y} ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Q ${b.x} ${b.y} ${p4.x} ${p4.y} L ${m(p4.x)} ${p4.y} Q ${m(b.x)} ${b.y} ${m(p3.x)} ${p3.y} L ${m(p2.x)} ${p2.y} Q ${m(t.x)} ${t.y} ${m(p1.x)} ${p1.y} L 0 ${Y} Z`;
}

function calculateMenuPath(W: number, H_screen: number) {
  const cx = W / 2;
  const topW = Math.min(250, W - 60), botW = Math.min(120, topW - 80);
  const t = { x: cx + topW / 2, y: 56 }, b = { x: cx + botW / 2, y: 118 };
  const dx = b.x - t.x, dy = b.y - t.y;
  const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
  const tan = RADIUS * Math.tan(Math.atan2(Math.abs(dy), Math.abs(dx)) / 2);
  const p1 = { x: t.x + tan, y: 56 }, p2 = { x: t.x + ux * tan, y: t.y + uy * tan };
  const p3 = { x: b.x - ux * tan, y: b.y - uy * tan }, p4 = { x: b.x - tan, y: 118 };
  const m = (v: number) => cx - (v - cx);
  return `M 0 ${H_screen} L ${W} ${H_screen} L ${W} 80 Q ${W} 56 ${Math.max(W - 24, p1.x)} 56 L ${p1.x} ${p1.y} Q ${t.x} ${t.y} ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Q ${b.x} ${b.y} ${p4.x} ${p4.y} L ${m(p4.x)} ${p4.y} Q ${m(b.x)} ${b.y} ${m(p3.x)} ${p3.y} L ${m(p2.x)} ${p2.y} Q ${m(t.x)} ${t.y} ${m(p1.x)} ${p1.y} L ${Math.min(24, m(p1.x))} 56 Q 0 56 0 80 Z`;
}
