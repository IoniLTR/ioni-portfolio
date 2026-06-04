"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

const LiquidEther = dynamic(() => import("@/app/components/backgrounds/LiquidEther"), {
    ssr: false,
});


const liquidButtonClass =
    "home-cta glass-form-submit group inline-flex h-[68px] w-[68px] sm:h-[78px] sm:w-[78px] md:h-[90px] md:w-[90px] lg:h-[142px] lg:w-[142px] items-center justify-center rounded-[20px] md:rounded-[24px] lg:rounded-[28px] transition-transform duration-300 hover:scale-[1.03] active:scale-95";

const ctaLabelClass =
    "home-cta-label button-text-violet-gradient text-[16px] sm:text-[20px] md:text-[24px] lg:text-[36px]";
const mobileProjectsButtonClass =
    "home-cta glass-form-submit home-reveal-up inline-flex h-[52px] min-w-[190px] items-center justify-center rounded-full px-7 text-[15px] font-black uppercase tracking-[0.06em] text-[rgb(var(--c2))] transition-transform duration-300 active:scale-95 hover:scale-[1.02] sm:h-[56px] sm:min-w-[210px] sm:text-[16px] md:h-[60px] md:min-w-[230px] md:text-[17px]";
const tabletProjectsButtonClass =
    "home-cta glass-form-submit home-reveal-up inline-flex h-[46px] min-w-[160px] items-center justify-center rounded-full px-5 text-[13px] font-black uppercase tracking-[0.06em] text-[rgb(var(--c2))] transition-transform duration-300 active:scale-95 hover:scale-[1.02] sm:h-[50px] sm:min-w-[176px] sm:text-[14px] md:h-[54px] md:min-w-[196px] md:text-[15px]";

const heroTopTitleClass =
    "uppercase text-[rgb(var(--c2))] leading-[1.06]";

const heroMidTextClass =
    "uppercase text-[rgb(var(--c2))] leading-[1.08]";

const heroFontStyle = { fontFamily: "var(--font-main)" } as const;
const imageBottomFadeMask = {
    WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 20%, black 100%)",
    maskImage: "linear-gradient(to top, transparent 0%, black 20%, black 100%)",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
} as const;
const homeViewportDimension = "100dvh";
const homeViewportStyle = { minHeight: homeViewportDimension, height: homeViewportDimension } as const;
const homeSectionStyle = {
    ...homeViewportStyle,
    marginTop: "calc(var(--header-height, 102px) * -1)",
} as const;
const responsiveHomeInfo40FontSize = "clamp(27.09px, 2.6455vw, 52.91px)";
const heroInfo40TextStyle = { fontFamily: "var(--font-main)", fontSize: responsiveHomeInfo40FontSize } as const;
const responsiveHomeInfoMobileFontSize = "clamp(14px, 4.1vw, 34px)";
const heroInfoMobileTextStyle = { fontFamily: "var(--font-main)", fontSize: responsiveHomeInfoMobileFontSize } as const;
const responsiveHomeInfoTabletFontSize = "clamp(14px, 2.2vw, 24px)";
const heroInfoTabletTextStyle = { fontFamily: "var(--font-main)", fontSize: responsiveHomeInfoTabletFontSize } as const;
const homeLiquidColors = ["#8a5cf6", "#8a5cf6", "#ffffff"];
const HOME_HERO_TEXT = {
    fr: {
        sectionAria: "Accueil",
        search: "PORTFOLIO DE\nCOMPETENCES BUT MMI",
        topLeft: "IONI LETELLIER\nBUT3 MMI DWDI",
        topRight: "DEVELOPPEMENT WEB\n& DISPOSITIFS INTERACTIFS",
        experience: "2 ANS\nD'APPRENTISSAGE EN ALTERNANCE",
        nextStep: "PROJETS, PREUVES\nET RECUL CRITIQUE",
        cta: "VOIR PROJETS",
        ctaAria: "Voir projets",
        role: "PORTFOLIO DE COMPETENCES",
        heroAlt: "Alter ego central",
        revealAlt: "Alter ego central revele",
    },
    en: {
        sectionAria: "Home",
        search: "MMI SKILLS\nPORTFOLIO",
        topLeft: "IONI LETELLIER\n3RD-YEAR MMI DWDI",
        topRight: "WEB DEVELOPMENT &\nINTERACTIVE MEDIA",
        experience: "2 YEARS OF\nWORK-STUDY LEARNING",
        nextStep: "PROJECTS, PROOFS\nAND CRITICAL REFLECTION",
        cta: "VIEW PROJECTS",
        ctaAria: "View projects",
        role: "SKILLS PORTFOLIO",
        heroAlt: "Central alter ego",
        revealAlt: "Revealed central alter ego",
    },
} as const;

const revealSequenceDelay = {
    button: 80,
    search: 280,
    topLeft: 780,
    topRight: 1280,
    experience: 1780,
    nextStep: 2280,
} as const;

const buttonRevealStyle = { animationDelay: `${revealSequenceDelay.button}ms` } as const;

const revealDirectionClass = {
    left: "home-reveal-left",
    right: "home-reveal-right",
} as const;
type RevealDirection = keyof typeof revealDirectionClass;
type Pointer = {
    x: number;
    y: number;
};
type BrushPoint = {
    x: number;
    y: number;
    radius: number;
    alpha: number;
};
type BrushTrailOptions = {
    radiusScale?: number;
    lateralScale?: number;
};
type NavigatorWithConnection = Navigator & {
    connection?: {
        saveData?: boolean;
    };
};

const brushConfig = {
    maxPoints: 44,
    bristleCount: 2,
    minRadius: 56,
    maxRadius: 136,
    spacing: 20,
    minMoveDistance: 0.8,
    fadePerFrame: 0.02,
    growthPerFrame: 0.28,
    alphaCutoff: 0.02,
} as const;

function withRevealDelay(baseStyle: CSSProperties, delayMs: number): CSSProperties {
    return { ...baseStyle, animationDelay: `${delayMs}ms` };
}

type RevealTextBlockProps = {
    as?: "h2" | "p";
    className: string;
    style: CSSProperties;
    direction: RevealDirection;
    text: string;
    revealDelayMs: number;
};

function RevealTextBlock({
    as = "p",
    className,
    style,
    direction,
    text,
    revealDelayMs,
}: RevealTextBlockProps) {
    const Tag = as;
    return (
        <Tag className={`${className} ${revealDirectionClass[direction]}`} style={withRevealDelay(style, revealDelayMs)}>
            <span aria-hidden="true" className="block whitespace-pre-line">
                {text}
            </span>
            <span className="sr-only whitespace-pre-line">{text}</span>
        </Tag>
    );
}

function CtaArrow() {
    return (
        <svg
            className="home-cta-arrow h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-16 lg:w-16 text-[rgb(var(--c2))]"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path d="M12 4.5V17.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M6.5 12.2L12 17.8L17.5 12.2" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

type ProjectsCtaProps = {
    className: string;
    ctaLabel: string;
    ctaAriaLabel: string;
};

function ProjectsCta({ className, ctaLabel, ctaAriaLabel }: ProjectsCtaProps) {
    return (
        <div className={`${className} home-reveal-up`} style={buttonRevealStyle}>
            <span className={ctaLabelClass}>{ctaLabel}</span>
            <a href="#projets" className={liquidButtonClass} aria-label={ctaAriaLabel}>
                <CtaArrow />
            </a>
        </div>
    );
}

export default function Home() {
    const { isEn } = useLanguage();
    const homeHeroText = isEn ? HOME_HERO_TEXT.en : HOME_HERO_TEXT.fr;
    const desktopMaskContentRef = useRef<HTMLDivElement>(null);
    const mobileMaskContentRef = useRef<HTMLDivElement>(null);
    const trailPointsRef = useRef<BrushPoint[]>([]);
    const lastPaintedPointerRef = useRef<Pointer | null>(null);
    const lastFrameTimeRef = useRef<number | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const autoSweepFrameRef = useRef<number | null>(null);
    const autoSweepIntervalRef = useRef<number | null>(null);
    const isPointerInsideRef = useRef(false);
    const lastHoverActivityRef = useRef(0);
    const queuedClientPointerRef = useRef<Pointer | null>(null);
    const pointerPaintFrameRef = useRef<number | null>(null);

    const getActiveMaskElement = () => {
        const desktopMaskElement = desktopMaskContentRef.current;
        const mobileMaskElement = mobileMaskContentRef.current;

        if (desktopMaskElement && desktopMaskElement.offsetParent !== null) {
            return desktopMaskElement;
        }

        if (mobileMaskElement && mobileMaskElement.offsetParent !== null) {
            return mobileMaskElement;
        }

        return desktopMaskElement ?? mobileMaskElement;
    };

    const renderBrushMask = () => {
        const maskElements = [desktopMaskContentRef.current, mobileMaskContentRef.current].filter(
            (element): element is HTMLDivElement => element !== null,
        );
        if (maskElements.length === 0) return;

        const points = trailPointsRef.current;
        if (points.length === 0) {
            for (const element of maskElements) {
                element.style.webkitMaskImage = "none";
                element.style.maskImage = "none";
                element.style.opacity = "0";
            }
            return;
        }

        let gradientMask = "";
        for (let index = 0; index < points.length; index += 1) {
            const point = points[index];
            if (index > 0) {
                gradientMask += ", ";
            }

            const strongEdge = Math.min(0.95, point.alpha);
            const softEdge = Math.max(0, point.alpha * 0.45);
            gradientMask += `radial-gradient(circle ${point.radius}px at ${point.x}px ${point.y}px, rgba(0, 0, 0, ${strongEdge}) 0%, rgba(0, 0, 0, ${strongEdge}) 42%, rgba(0, 0, 0, ${softEdge}) 70%, rgba(0, 0, 0, 0) 100%)`;
        }

        const opacity = `${Math.min(1, (points[0]?.alpha ?? 0) * 1.25)}`;
        for (const element of maskElements) {
            element.style.webkitMaskImage = gradientMask;
            element.style.maskImage = gradientMask;
            element.style.opacity = opacity;
        }
    };

    const addBrushStamp = (x: number, y: number, intensity: number, angle: number, options: BrushTrailOptions = {}) => {
        const points = trailPointsRef.current;
        const radiusScale = options.radiusScale ?? 1;
        const lateralScale = options.lateralScale ?? 1;

        // Create a few offset dabs each step so the trail feels like a brush stroke.
        for (let i = 0; i < brushConfig.bristleCount; i += 1) {
            const lateralOffset = (i === 0 ? 0 : 8 + Math.random() * 26) * lateralScale;
            const bristleAngle = angle + (Math.random() - 0.5) * 1.15 + (i - 1) * 0.34;

            points.unshift({
                x: x + Math.cos(bristleAngle) * lateralOffset,
                y: y + Math.sin(bristleAngle) * lateralOffset,
                radius: (brushConfig.minRadius + Math.random() * (brushConfig.maxRadius - brushConfig.minRadius)) * radiusScale,
                alpha: Math.min(0.92, 0.36 + intensity * 0.48 + Math.random() * 0.18),
            });
        }

        if (points.length > brushConfig.maxPoints) {
            points.length = brushConfig.maxPoints;
        }
    };

    const paintBrushTrail = ({ x, y }: Pointer, options: BrushTrailOptions = {}) => {
        const previous = lastPaintedPointerRef.current;
        if (!previous) {
            addBrushStamp(x, y, 1, 0, options);
            lastPaintedPointerRef.current = { x, y };
            return;
        }

        const dx = x - previous.x;
        const dy = y - previous.y;
        const distance = Math.hypot(dx, dy);
        if (distance < brushConfig.minMoveDistance) {
            return;
        }

        const direction = Math.atan2(dy, dx);
        const steps = Math.ceil(distance / brushConfig.spacing);

        for (let step = 1; step <= steps; step += 1) {
            const t = step / steps;
            const ix = previous.x + dx * t;
            const iy = previous.y + dy * t;
            addBrushStamp(ix, iy, 1 - t * 0.35, direction, options);
        }

        lastPaintedPointerRef.current = { x, y };
    };

    const fadeBrushTrail = (frameScale: number) => {
        const points = trailPointsRef.current;
        let nextSize = 0;

        for (let index = 0; index < points.length; index += 1) {
            const point = points[index];
            point.alpha -= brushConfig.fadePerFrame * frameScale * (1 + index * 0.03);
            point.radius += brushConfig.growthPerFrame * frameScale;

            if (point.alpha > brushConfig.alphaCutoff) {
                points[nextSize] = point;
                nextSize += 1;
            }
        }

        points.length = nextSize;
    };

    const startBrushLoop = () => {
        if (animationFrameRef.current !== null) {
            return;
        }

        const animate = (now: number) => {
            const lastFrameTime = lastFrameTimeRef.current ?? now;
            const deltaMs = Math.min(34, Math.max(8, now - lastFrameTime));
            const frameScale = deltaMs / 16.67;
            lastFrameTimeRef.current = now;

            fadeBrushTrail(frameScale);
            renderBrushMask();

            if (trailPointsRef.current.length > 0) {
                animationFrameRef.current = requestAnimationFrame(animate);
            } else {
                animationFrameRef.current = null;
                lastFrameTimeRef.current = null;
            }
        };

        animationFrameRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        return () => {
            if (pointerPaintFrameRef.current !== null) {
                cancelAnimationFrame(pointerPaintFrameRef.current);
            }
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            if (autoSweepFrameRef.current !== null) {
                cancelAnimationFrame(autoSweepFrameRef.current);
            }
            if (autoSweepIntervalRef.current !== null) {
                window.clearInterval(autoSweepIntervalRef.current);
            }
            lastFrameTimeRef.current = null;
        };
    }, []);

    // Run automatic sweeps:
    // - 300px..1023px: loop every 7s
    // - 1024px..2000px: launch after 5s without hover, then repeat every 7s while still inactive
    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        if (typeof window === "undefined") return;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const saveDataEnabled = (navigator as NavigatorWithConnection).connection?.saveData === true;

        if (prefersReducedMotion || saveDataEnabled) {
            trailPointsRef.current = [];
            lastPaintedPointerRef.current = null;
            renderBrushMask();
            return;
        }

        const minSweepWidth = 300;
        const mobileMaxSweepWidth = 1023;
        const desktopMinSweepWidth = 1024;
        const desktopMaxSweepWidth = 2000;
        const repeatEveryMs = 7000;
        const desktopIdleDelayMs = 5000;
        const desktopIdlePollMs = 320;
        const sweepDurationMs = 920;
        const sweepGapMs = 180;
        const sweepSequence = [
            { direction: "right", yRatio: 0.22 },
            { direction: "left", yRatio: 0.50 },
            { direction: "right", yRatio: 0.78 },
        ] as const;
        const totalDurationMs = sweepSequence.length * sweepDurationMs + (sweepSequence.length - 1) * sweepGapMs;

        const easeInOutQuad = (progress: number) => {
            return progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        };

        let cancelled = false;
        let isSweepRunning = false;
        let lastDesktopSweepAt = -Infinity;

        if (lastHoverActivityRef.current === 0) {
            lastHoverActivityRef.current = window.performance.now();
        }

        const getSweepMode = () => {
            const width = window.innerWidth;
            if (width >= minSweepWidth && width <= mobileMaxSweepWidth) {
                return "mobile";
            }
            if (width >= desktopMinSweepWidth && width <= desktopMaxSweepWidth) {
                return "desktop";
            }
            return "none";
        };

        const stopAutoSweepFrame = () => {
            if (autoSweepFrameRef.current !== null) {
                cancelAnimationFrame(autoSweepFrameRef.current);
                autoSweepFrameRef.current = null;
            }
            isSweepRunning = false;
        };

        const stopAutoSweepInterval = () => {
            if (autoSweepIntervalRef.current !== null) {
                window.clearInterval(autoSweepIntervalRef.current);
                autoSweepIntervalRef.current = null;
            }
        };

        const runSweepCycle = () => {
            const modeAtStart = getSweepMode();
            if (cancelled || modeAtStart === "none" || isSweepRunning) {
                return;
            }

            if (modeAtStart === "desktop") {
                lastDesktopSweepAt = window.performance.now();
            }
            isSweepRunning = true;
            let startAt: number | null = null;

            const animateSweep = (now: number) => {
                if (cancelled) return;
                if (modeAtStart === "desktop" && isPointerInsideRef.current) {
                    isSweepRunning = false;
                    lastPaintedPointerRef.current = null;
                    startBrushLoop();
                    autoSweepFrameRef.current = null;
                    return;
                }

                const maskElement = getActiveMaskElement();
                if (!maskElement) {
                    autoSweepFrameRef.current = requestAnimationFrame(animateSweep);
                    return;
                }

                if (startAt === null) {
                    startAt = now;
                    trailPointsRef.current = [];
                    lastPaintedPointerRef.current = null;
                }

                const elapsed = now - startAt;
                if (elapsed >= totalDurationMs) {
                    isSweepRunning = false;
                    lastPaintedPointerRef.current = null;
                    startBrushLoop();
                    autoSweepFrameRef.current = null;
                    return;
                }

                let sweepStart = 0;
                let activeSweepIndex = -1;
                let localProgress = 0;

                for (let index = 0; index < sweepSequence.length; index += 1) {
                    const sweepEnd = sweepStart + sweepDurationMs;
                    if (elapsed >= sweepStart && elapsed <= sweepEnd) {
                        activeSweepIndex = index;
                        localProgress = (elapsed - sweepStart) / sweepDurationMs;
                        break;
                    }
                    sweepStart = sweepEnd + sweepGapMs;
                }

                if (activeSweepIndex === -1) {
                    fadeBrushTrail(1);
                    renderBrushMask();
                    autoSweepFrameRef.current = requestAnimationFrame(animateSweep);
                    return;
                }

                const rect = maskElement.getBoundingClientRect();
                const margin = rect.width * 0.08;
                const sweep = sweepSequence[activeSweepIndex];
                const fromX = sweep.direction === "right" ? -margin : rect.width + margin;
                const toX = sweep.direction === "right" ? rect.width + margin : -margin;
                const easedProgress = easeInOutQuad(localProgress);
                const isNarrowSweep = window.innerWidth <= 425;

                const x = fromX + (toX - fromX) * easedProgress;
                const y =
                    rect.height * sweep.yRatio +
                    Math.sin(localProgress * Math.PI * 2.4) *
                    (isNarrowSweep ? Math.min(4.2, rect.height * 0.0085) : Math.min(10, rect.height * 0.018));

                paintBrushTrail(
                    { x, y },
                    isNarrowSweep ? { radiusScale: 0.44, lateralScale: 0.46 } : undefined,
                );
                fadeBrushTrail(0.92);
                renderBrushMask();
                autoSweepFrameRef.current = requestAnimationFrame(animateSweep);
            };

            autoSweepFrameRef.current = requestAnimationFrame(animateSweep);
        };

        const syncSweepMode = () => {
            const mode = getSweepMode();

            if (mode === "mobile") {
                stopAutoSweepInterval();
                runSweepCycle();
                autoSweepIntervalRef.current = window.setInterval(runSweepCycle, repeatEveryMs);
                return;
            }

            if (mode === "desktop") {
                stopAutoSweepInterval();
                stopAutoSweepFrame();
                autoSweepIntervalRef.current = window.setInterval(() => {
                    if (cancelled || isSweepRunning || isPointerInsideRef.current) {
                        return;
                    }

                    const now = window.performance.now();
                    const idleForMs = now - lastHoverActivityRef.current;
                    const elapsedSinceLastSweep = now - lastDesktopSweepAt;

                    if (idleForMs >= desktopIdleDelayMs && elapsedSinceLastSweep >= repeatEveryMs) {
                        runSweepCycle();
                    }
                }, desktopIdlePollMs);
                return;
            }

            stopAutoSweepInterval();
            stopAutoSweepFrame();
            trailPointsRef.current = [];
            lastPaintedPointerRef.current = null;
            renderBrushMask();
        };

        syncSweepMode();
        window.addEventListener("resize", syncSweepMode);

        return () => {
            cancelled = true;
            window.removeEventListener("resize", syncSweepMode);
            stopAutoSweepInterval();
            stopAutoSweepFrame();
        };
    }, []);
    /* eslint-enable react-hooks/exhaustive-deps */

    const handleMouseEnter = () => {
        isPointerInsideRef.current = true;
        lastHoverActivityRef.current = window.performance.now();
    };

    const flushQueuedPointerPaint = () => {
        pointerPaintFrameRef.current = null;
        const clientPointer = queuedClientPointerRef.current;
        if (!clientPointer) return;

        queuedClientPointerRef.current = null;
        const maskElement = getActiveMaskElement();
        if (!maskElement) return;

        const rect = maskElement.getBoundingClientRect();
        const pointer = {
            x: clientPointer.x - rect.left,
            y: clientPointer.y - rect.top,
        };

        paintBrushTrail(pointer);
        renderBrushMask();
        startBrushLoop();
    };

    const queuePointerPaint = (clientX: number, clientY: number) => {
        queuedClientPointerRef.current = { x: clientX, y: clientY };
        if (pointerPaintFrameRef.current !== null) {
            return;
        }

        pointerPaintFrameRef.current = requestAnimationFrame(flushQueuedPointerPaint);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        isPointerInsideRef.current = true;
        lastHoverActivityRef.current = window.performance.now();
        queuePointerPaint(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
        isPointerInsideRef.current = false;
        lastHoverActivityRef.current = window.performance.now();
        queuedClientPointerRef.current = null;
        if (pointerPaintFrameRef.current !== null) {
            cancelAnimationFrame(pointerPaintFrameRef.current);
            pointerPaintFrameRef.current = null;
        }
        lastPaintedPointerRef.current = null;
        startBrushLoop();
    };

    return (
        <section
            id="home"
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            aria-label={homeHeroText.sectionAria}
            className="relative isolate w-full overflow-hidden"
            style={homeSectionStyle}
        >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                <LiquidEther
                    mouseForce={20}
                    cursorSize={100}
                    isViscous
                    viscous={30}
                    colors={homeLiquidColors}
                    autoDemo
                    autoSpeed={0.5}
                    autoIntensity={2.2}
                    isBounce={false}
                    resolution={0.5}
                    className="absolute inset-0 opacity-[0.68]"
                />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[1512px]" style={homeViewportStyle}>
                <div className="absolute inset-x-0 z-30 px-3 max-[425px]:block max-[425px]:top-auto max-[425px]:bottom-[calc(100vw_*_759_/_979_+_8px)] min-[426px]:hidden lg:hidden">
                    <div className="mx-auto w-full max-w-[980px]">
                        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                            <RevealTextBlock
                                as="h2"
                                className={`px-1 text-right leading-[1.2] ${heroMidTextClass}`}
                                style={heroInfoMobileTextStyle}
                                direction="left"
                                text={homeHeroText.topLeft}
                                revealDelayMs={revealSequenceDelay.topLeft}
                            />
                            <RevealTextBlock
                                as="h2"
                                className={`px-1 text-left leading-[1.2] ${heroMidTextClass}`}
                                style={heroInfoMobileTextStyle}
                                direction="right"
                                text={homeHeroText.topRight}
                                revealDelayMs={revealSequenceDelay.topRight}
                            />
                            <RevealTextBlock
                                className={`px-1 text-right leading-[1.2] ${heroMidTextClass}`}
                                style={heroInfoMobileTextStyle}
                                direction="left"
                                text={homeHeroText.search}
                                revealDelayMs={revealSequenceDelay.search}
                            />
                            <RevealTextBlock
                                className={`px-1 text-left leading-[1.2] ${heroMidTextClass}`}
                                style={heroInfoMobileTextStyle}
                                direction="right"
                                text={homeHeroText.experience}
                                revealDelayMs={revealSequenceDelay.experience}
                            />
                        </div>

                        <RevealTextBlock
                            className={`mt-4 text-center leading-[1.2] ${heroMidTextClass}`}
                            style={heroInfoMobileTextStyle}
                            direction="left"
                            text={homeHeroText.nextStep}
                            revealDelayMs={revealSequenceDelay.nextStep}
                        />

                        <div className="mt-4 flex justify-center">
                            <a href="#projets" className={mobileProjectsButtonClass} aria-label={homeHeroText.ctaAria}>
                                {homeHeroText.cta}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 top-[9.2%] z-30 hidden min-[426px]:flex lg:hidden items-start justify-between px-[8.5%]">
                    <RevealTextBlock
                        as="h2"
                        className={`max-w-[41%] text-right leading-[1.14] ${heroTopTitleClass}`}
                        style={heroInfoTabletTextStyle}
                        direction="left"
                        text={homeHeroText.topLeft}
                        revealDelayMs={revealSequenceDelay.topLeft}
                    />
                    <RevealTextBlock
                        as="h2"
                        className={`max-w-[41%] text-left leading-[1.14] ${heroTopTitleClass}`}
                        style={heroInfoTabletTextStyle}
                        direction="right"
                        text={homeHeroText.topRight}
                        revealDelayMs={revealSequenceDelay.topRight}
                    />
                </div>

                <div className="absolute inset-x-0 top-[28.5%] z-30 hidden min-[426px]:block lg:hidden px-[7%]">
                    <div className="flex items-start justify-between">
                        <RevealTextBlock
                            className={`max-w-[36%] text-right leading-[1.14] ${heroMidTextClass}`}
                            style={heroInfoTabletTextStyle}
                            direction="left"
                            text={homeHeroText.search}
                            revealDelayMs={revealSequenceDelay.search}
                        />
                        <div className="max-w-[30%] text-left">
                            <RevealTextBlock
                                className={`relative -left-[4%] leading-[1.14] ${heroMidTextClass}`}
                                style={heroInfoTabletTextStyle}
                                direction="right"
                                text={homeHeroText.experience}
                                revealDelayMs={revealSequenceDelay.experience}
                            />
                        </div>
                    </div>

                    <div className="mt-7 grid grid-cols-[36%_30%] items-start justify-between md:mt-9">
                        <div className="flex justify-end">
                            <a href="#projets" className={tabletProjectsButtonClass} aria-label={homeHeroText.ctaAria}>
                                {homeHeroText.cta}
                            </a>
                        </div>
                        <div className="text-left">
                            <RevealTextBlock
                                className={`leading-[1.14] ${heroMidTextClass}`}
                                style={heroInfoTabletTextStyle}
                                direction="right"
                                text={homeHeroText.nextStep}
                                revealDelayMs={revealSequenceDelay.nextStep}
                            />
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 top-[11%] z-30 hidden lg:flex items-start justify-between px-[12%]">
                    <RevealTextBlock
                        as="h2"
                        className={`max-w-[42%] text-right ${heroTopTitleClass}`}
                        style={heroInfo40TextStyle}
                        direction="left"
                        text={homeHeroText.topLeft}
                        revealDelayMs={revealSequenceDelay.topLeft}
                    />
                    <RevealTextBlock
                        as="h2"
                        className={`max-w-[44%] text-left ${heroTopTitleClass}`}
                        style={heroInfo40TextStyle}
                        direction="right"
                        text={homeHeroText.topRight}
                        revealDelayMs={revealSequenceDelay.topRight}
                    />
                </div>

                <div className="absolute inset-x-0 top-[30%] z-30 hidden lg:block px-[4.5%]">
                    <div className="flex items-start justify-between px-[10%]">
                        <RevealTextBlock
                            className={`max-w-[34%] text-right ${heroMidTextClass}`}
                            style={heroInfo40TextStyle}
                            direction="left"
                            text={homeHeroText.search}
                            revealDelayMs={revealSequenceDelay.search}
                        />
                        <div className="relative -right-[2%] max-w-[26%] text-left">
                            <RevealTextBlock
                                className={`${heroMidTextClass} relative -left-[6%]`}
                                style={heroInfo40TextStyle}
                                direction="right"
                                text={homeHeroText.experience}
                                revealDelayMs={revealSequenceDelay.experience}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <div className="relative -right-[2%] max-w-[26%] text-left">
                            <RevealTextBlock
                                className={`mt-20 ${heroMidTextClass}`}
                                style={heroInfo40TextStyle}
                                direction="right"
                                text={homeHeroText.nextStep}
                                revealDelayMs={revealSequenceDelay.nextStep}
                            />
                        </div>
                    </div>
                </div>

                {/* Image normale avec ses nouvelles dimensions */}
                <div
                    className="pointer-events-none absolute bottom-0 left-1/2 z-20 hidden -translate-x-1/2 lg:block"
                    style={{
                        ...imageBottomFadeMask,
                        width: "min(92vw, max(500px, 64.7486vw), calc(77.2912vh * 979 / 759))",
                        aspectRatio: "979 / 759",
                    }}
                >
                    <Image
                        src="/images/io-face.webp"
                        alt={homeHeroText.heroAlt}
                        fill
                        sizes="(min-width: 1024px) 65vw, 92vw"
                        className="object-contain object-bottom"
                    />
                </div>

                <div
                    className="pointer-events-none absolute left-1/2 bottom-0 z-20 w-screen -translate-x-1/2 min-[426px]:w-[86vw] md:w-[78vw] lg:hidden"
                    style={{
                        ...imageBottomFadeMask,
                        aspectRatio: "979 / 759",
                    }}
                >
                    <Image
                        src="/images/io-face.webp"
                        alt={homeHeroText.heroAlt}
                        fill
                        sizes="(max-width: 1023px) 106vw, 65vw"
                        className="object-contain object-bottom"
                    />
                </div>

                {/* Image révélée au survol qui conserve ses anciennes dimensions */}
                <div
                    className="pointer-events-none absolute bottom-0 left-1/2 z-20 hidden -translate-x-1/2 lg:block"
                    style={{
                        ...imageBottomFadeMask,
                        width: "min(92vw, clamp(706px, 68.8492vw, 1377px), calc(82.1792vh * 1041 / 807))",
                        aspectRatio: "1041 / 807",
                    }}
                >
                    <div
                        ref={desktopMaskContentRef}
                        className="absolute inset-0 z-10"
                        style={{ opacity: 0 }}
                    >
                        <Image
                            src="/images/alter-io-face.webp"
                            alt={homeHeroText.revealAlt}
                            fill
                            loading="lazy"
                            sizes="(min-width: 2000px) 1377px, (min-width: 1024px) 68.85vw, 92vw"
                            className="object-contain object-bottom pointer-events-none"
                        />
                    </div>
                </div>

                <div
                    className="pointer-events-none absolute left-1/2 bottom-0 z-20 w-screen -translate-x-1/2 min-[426px]:w-[92vw] md:w-[84vw] lg:hidden"
                    style={{
                        ...imageBottomFadeMask,
                        aspectRatio: "1041 / 807",
                    }}
                >
                    <div
                        ref={mobileMaskContentRef}
                        className="absolute inset-0 z-10"
                        style={{ opacity: 0 }}
                    >
                        <Image
                            src="/images/alter-io-face.webp"
                            alt={homeHeroText.revealAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1023px) 118vw, 68.85vw"
                            className="object-contain object-bottom pointer-events-none"
                        />
                    </div>
                </div>

                <h1
                    className="absolute inset-x-0 bottom-[2.2%] z-30 px-3 text-center uppercase min-[426px]:bottom-[2.7%] md:bottom-[3.1%] lg:bottom-[6%]"
                    style={heroFontStyle}
                >
                    <span
                        className="home-liquid-title-line leading-[0.9] text-[clamp(30px,12vw,52px)] md:text-[clamp(42px,7.2vw,74px)] lg:text-[clamp(54px,8.47vw,128px)]"
                    >
                        IONI LETELLIER
                    </span>
                    <span
                        className="home-liquid-title-line leading-[0.9] text-[clamp(22px,9vw,40px)] md:text-[clamp(32px,5.8vw,58px)] lg:text-[clamp(42px,6.61vw,100px)]"
                    >
                        {homeHeroText.role}
                    </span>
                </h1>

                <ProjectsCta
                    className="absolute left-[6.4%] bottom-[13.5%] z-40 hidden lg:flex flex-col items-center gap-3"
                    ctaLabel={homeHeroText.cta}
                    ctaAriaLabel={homeHeroText.ctaAria}
                />
            </div>
        </section>
    );
}
