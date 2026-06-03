"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

type ProgressiveSectionProps = {
  id?: string;
  children: ReactNode;
  rootMargin?: string;
  placeholderMinHeight?: string;
};

export default function ProgressiveSection({
  id,
  children,
  rootMargin = "0px 0px 220px 0px",
  placeholderMinHeight = "70vh",
}: ProgressiveSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (isMounted) return;

    const host = hostRef.current;
    if (!host) return;

    const mountForHashTarget = () => {
      const targetId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      if (host === target) {
        setIsMounted(true);
        return;
      }

      const relation = host.compareDocumentPosition(target);
      const isBeforeTarget = Boolean(relation & Node.DOCUMENT_POSITION_FOLLOWING);
      if (isBeforeTarget) {
        setIsMounted(true);
      }
    };

    mountForHashTarget();
    window.addEventListener("hashchange", mountForHashTarget);
    return () => window.removeEventListener("hashchange", mountForHashTarget);
  }, [isMounted]);

  useEffect(() => {
    if (isMounted) return;

    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [isMounted, rootMargin]);

  const hostStyle: CSSProperties = {
    scrollMarginTop: "var(--header-safe-height)",
    ...(isMounted ? {} : { minHeight: placeholderMinHeight }),
  };

  return (
    <div id={id} ref={hostRef} style={hostStyle}>
      {isMounted ? children : null}
    </div>
  );
}
