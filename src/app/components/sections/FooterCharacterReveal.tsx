"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";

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

type FooterCharacterRevealProps = {
  children?: ReactNode;
};

export default function FooterCharacterReveal({ children }: FooterCharacterRevealProps) {
  const maskContentRef = useRef<HTMLDivElement>(null);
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

  const renderBrushMask = () => {
    const maskElement = maskContentRef.current;
    if (!maskElement) {
      return;
    }

    const points = trailPointsRef.current;
    if (points.length === 0) {
      maskElement.style.webkitMaskImage = "none";
      maskElement.style.maskImage = "none";
      maskElement.style.opacity = "0";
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

    maskElement.style.webkitMaskImage = gradientMask;
    maskElement.style.maskImage = gradientMask;
    maskElement.style.opacity = `${Math.min(1, (points[0]?.alpha ?? 0) * 1.25)}`;
  };

  const addBrushStamp = (x: number, y: number, intensity: number, angle: number, options: BrushTrailOptions = {}) => {
    const points = trailPointsRef.current;
    const radiusScale = options.radiusScale ?? 1;
    const lateralScale = options.lateralScale ?? 1;

    // Multiple offset dabs per step create a paintbrush-like trail.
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
    const mobileMaxSweepWidth = 1024;
    const desktopMinSweepWidth = 1025;
    const desktopMaxSweepWidth = 2000;
    const repeatEveryMs = 7000;
    const desktopIdleDelayMs = 5000;
    const desktopIdlePollMs = 320;
    const sweepDurationMs = 920;
    const sweepGapMs = 180;
    const sweepSequence = [
      { direction: "right", yRatio: 0.22 },
      { direction: "left", yRatio: 0.5 },
      { direction: "right", yRatio: 0.78 },
    ] as const;
    const totalDurationMs = sweepSequence.length * sweepDurationMs + (sweepSequence.length - 1) * sweepGapMs;

    const easeInOutQuad = (progress: number) =>
      progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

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

        const maskElement = maskContentRef.current;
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

  const flushQueuedPointerPaint = () => {
    pointerPaintFrameRef.current = null;
    const clientPointer = queuedClientPointerRef.current;
    if (!clientPointer) return;

    queuedClientPointerRef.current = null;
    const maskElement = maskContentRef.current;
    if (!maskElement) return;

    const rect = maskElement.getBoundingClientRect();
    paintBrushTrail({
      x: clientPointer.x - rect.left,
      y: clientPointer.y - rect.top,
    });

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

  const handleMouseEnter = () => {
    isPointerInsideRef.current = true;
    lastHoverActivityRef.current = window.performance.now();
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    isPointerInsideRef.current = true;
    lastHoverActivityRef.current = window.performance.now();
    queuePointerPaint(event.clientX, event.clientY);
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
    <div
      className="absolute inset-0 z-20"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Portrait central"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-[min(94vw,clamp(320px,52vw,860px))] min-[426px]:w-[84%] min-[1025px]:w-[min(86vw,clamp(560px,50vw,980px))]"
        style={{
          aspectRatio: "979 / 759",
        }}
      >
        <Image
          src="/images/io-face.webp"
          alt="Alter ego central"
          fill
          sizes="(max-width: 425px) 94vw, (max-width: 1024px) 84vw, (max-width: 2000px) 50vw, 980px"
          className="object-contain object-bottom"
          priority={false}
        />

      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-[min(96vw,clamp(340px,56vw,920px))] min-[426px]:w-[88%] min-[1025px]:w-[min(88vw,clamp(620px,54vw,1060px))]"
        style={{
          aspectRatio: "1041 / 807",
        }}
      >
        <div ref={maskContentRef} className="absolute inset-0" style={{ opacity: 0 }}>
          <Image
            src="/images/alter-io-face.webp"
            alt="Alter ego central revele"
            fill
            loading="lazy"
            sizes="(max-width: 425px) 96vw, (max-width: 1024px) 88vw, (max-width: 2000px) 54vw, 1060px"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {children ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(0px,0.45vw,6px)] z-40">
          {children}
        </div>
      ) : null}
    </div>
  );
}
