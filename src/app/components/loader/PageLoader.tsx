"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

type PageLoaderProps = {
  children: ReactNode;
  minDurationMs?: number;
  fadeOutMs?: number;
  maxWaitMs?: number;
};

const AUTO_PROGRESS_CAP = 92;
const MEDIA_MANIFEST_ENDPOINT = "/api/media-manifest?scope=all";
const DEFAULT_MAX_WAIT_MS = 15000;
const IMAGE_EXTENSIONS = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm"]);

type MediaManifestResponse = {
  assets?: string[];
};

const waitForWindowLoad = (): Promise<void> =>
  new Promise((resolve) => {
    if (document.readyState === "complete") {
      resolve();
      return;
    }

    window.addEventListener("load", () => resolve(), { once: true });
  });

const getFileExtension = (assetPath: string): string => assetPath.split("?")[0].split(".").pop()?.toLowerCase() ?? "";

const preloadImage = (assetPath: string): Promise<void> =>
  new Promise((resolve) => {
    const image = new window.Image();
    image.decoding = "async";
    image.src = assetPath;

    if (image.complete) {
      resolve();
      return;
    }

    image.onload = () => resolve();
    image.onerror = () => resolve();
  });

const preloadVideoMetadata = (assetPath: string): Promise<void> =>
  new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.src = assetPath;

    const cleanup = () => {
      video.removeAttribute("src");
      video.load();
      resolve();
    };

    video.onloadeddata = cleanup;
    video.onerror = cleanup;
  });

const preloadAsset = async (assetPath: string): Promise<void> => {
  try {
    const extension = getFileExtension(assetPath);

    if (IMAGE_EXTENSIONS.has(`.${extension}`)) {
      await preloadImage(assetPath);
      return;
    }

    if (VIDEO_EXTENSIONS.has(`.${extension}`)) {
      await preloadVideoMetadata(assetPath);
      return;
    }

    await fetch(assetPath, { cache: "force-cache" });
  } catch {
    // Ignore individual asset failures to avoid blocking the loader forever.
  }
};

type ConnectionInfo = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithConnection = Navigator & {
  connection?: ConnectionInfo;
};

const shouldSkipAggressivePreload = (): boolean => {
  const userAgent = navigator.userAgent.toLowerCase();
  const isBot = /bot|crawler|spider|crawling|lighthouse/i.test(userAgent);
  if (isBot) {
    return true;
  }

  const connection = (navigator as NavigatorWithConnection).connection;
  const effectiveType = connection?.effectiveType?.toLowerCase() ?? "";

  if (connection?.saveData || effectiveType.includes("2g") || effectiveType.includes("3g")) {
    return true;
  }

  return false;
};

const preloadMediaAssets = async (onProgress: (loaded: number, total: number) => void): Promise<void> => {
  try {
    const response = await fetch(MEDIA_MANIFEST_ENDPOINT, { cache: "force-cache" });
    if (!response.ok) {
      return;
    }

    const payload = (await response.json()) as MediaManifestResponse;
    const assets = Array.from(
      new Set(
        (payload.assets ?? []).filter(
          (asset): asset is string => typeof asset === "string" && asset.trim().length > 0,
        ),
      ),
    );

    if (assets.length === 0) {
      return;
    }

    onProgress(0, assets.length);

    const queue = assets.slice();
    const workerCount = Math.min(6, queue.length);
    let loaded = 0;

    const worker = async () => {
      while (queue.length > 0) {
        const nextAsset = queue.shift();
        if (!nextAsset) {
          break;
        }

        await preloadAsset(nextAsset);
        loaded += 1;
        onProgress(loaded, assets.length);
      }
    };

    await Promise.all(Array.from({ length: workerCount }, () => worker()));
  } catch {
    // If the manifest cannot be fetched, fall back to regular page load completion.
  }
};

export default function PageLoader({
  children,
  minDurationMs = 1100,
  fadeOutMs = 520,
  maxWaitMs = DEFAULT_MAX_WAIT_MS,
}: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const completedRef = useRef(false);
  const completeTimeoutRef = useRef<number | null>(null);
  const hideTimeoutRef = useRef<number | null>(null);
  const fallbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const startedAt = performance.now();
    let cancelled = false;

    const complete = () => {
      if (completedRef.current || cancelled) {
        return;
      }
      completedRef.current = true;

      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, minDurationMs - elapsed);

      completeTimeoutRef.current = window.setTimeout(() => {
        if (cancelled) {
          return;
        }

        setProgress(100);
        setIsDone(true);

        hideTimeoutRef.current = window.setTimeout(() => {
          if (cancelled) {
            return;
          }
          setIsVisible(false);
        }, fadeOutMs);
      }, wait);
    };

    const syncProgressFromMedia = (loaded: number, total: number) => {
      if (cancelled || total <= 0) {
        return;
      }
      // Progression basée de manière linéaire sur les assets avec un maximum atteignable pour la sécurité
      const mediaProgress = (loaded / total) * 100;
      setProgress(Math.max(0, Math.min(100, mediaProgress)));
    };

    const preloadPromise = shouldSkipAggressivePreload()
      ? Promise.resolve()
      : preloadMediaAssets(syncProgressFromMedia);

    void Promise.all([waitForWindowLoad(), preloadPromise]).then(() => {
      complete();
    });

    if (typeof maxWaitMs === "number" && maxWaitMs > 0) {
      fallbackTimeoutRef.current = window.setTimeout(() => {
        complete();
      }, maxWaitMs);
    }

    return () => {
      cancelled = true;

      if (completeTimeoutRef.current !== null) {
        window.clearTimeout(completeTimeoutRef.current);
      }
      if (hideTimeoutRef.current !== null) {
        window.clearTimeout(hideTimeoutRef.current);
      }
      if (fallbackTimeoutRef.current !== null) {
        window.clearTimeout(fallbackTimeoutRef.current);
      }
    };
  }, [fadeOutMs, maxWaitMs, minDurationMs]);

  return (
    <>
      {children}
      {isVisible ? (
        <div
          className={`site-loader${isDone ? " site-loader--done" : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Chargement du site"
        >
          <div className="site-loader__aurora" aria-hidden="true" />

          <div className="site-loader__content">
            <div className="site-loader__logo-shell">
              <div className="site-loader__logo-base">
                <Image
                  src="/images/logos/ILTR-WHITE.webp"
                  alt="Logo Ioni Letellier"
                  fill
                  priority
                  sizes="(max-width: 768px) 84vw, 68vw"
                  className="site-loader__logo-image site-loader__logo-image--base"
                />
              </div>

              <div
                className="site-loader__logo-fill"
                style={{ clipPath: `inset(0% ${100 - progress}% 0% 0%)` }}
              >
                <Image
                  src="/images/logos/ILTR-WHITE.webp"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 84vw, 68vw"
                  className="site-loader__logo-image site-loader__logo-image--fill"
                />
              </div>
            </div>

            <div className="site-loader__bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${Math.max(0.01, progress / 100)})` }} />
            </div>

            <p className="site-loader__percent">{Math.round(progress)}%</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
