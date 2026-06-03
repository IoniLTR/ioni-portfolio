"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import FooterCharacterReveal from "./FooterCharacterReveal";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

const FOOTER_SHAPE_PATH = "M815 0C815.03 0.00273682 842.106 2.46251 881.548 20.833C921.012 39.2136 917.143 40.6074 945.773 40.6074C974.404 40.6074 1369.05 41.666 1369.05 41.666C1369.18 41.6597 1420.15 39.2092 1441.79 50.4941C1463.42 61.7742 1464.99 77.2771 1465 77.3301V782.002C1465 782.002 1464.4 793.654 1456.07 802.129C1447.76 810.58 1428.2 808.76 1428.1 808.75C1428.1 808.75 1276.31 809.545 1265.3 809.545C1254.29 809.545 1255.77 810.59 1240.6 824.375C1225.42 838.161 1215 840 1215 840H250C250 840 239.583 838.161 224.404 824.375C209.226 810.59 210.714 809.545 199.702 809.545C188.688 809.545 36.9043 808.75 36.9043 808.75C36.796 808.76 17.2389 810.58 8.92871 802.129C0.595543 793.654 0 782.002 0 782.002V77.3301C0.00533356 77.2771 1.58462 61.7742 23.2139 50.4941C44.8527 39.2092 95.8217 41.6597 95.9521 41.666C95.9521 41.666 490.596 40.6074 519.227 40.6074C547.857 40.6074 543.988 39.2136 583.452 20.833C622.894 2.46251 649.97 0.00273682 650 0H815Z";
const MOBILE_FOOTER_TOP_SHAPE_PATH =
  "M59.1914 0L118.195 19.0088C120.177 19.6471 122.246 19.9717 124.328 19.9717H238.847C241.018 19.9717 243.176 19.6182 245.233 18.9248L301.394 0H355.77V435.432C355.574 442.466 351.748 448.59 346.1 452H10.1191C4.32727 448.503 0.451669 442.151 0.442383 434.893L0 80.3164V0H59.1914Z";
const MOBILE_FOOTER_BOTTOM_SHAPE_PATH =
  "M355.552 0V274.964C352.891 282.884 345.406 288.591 336.589 288.591H311.186C307.361 288.591 303.617 289.688 300.396 291.751L245.625 326.841C242.405 328.904 238.66 330 234.836 330H125.508C121.795 330 118.154 328.966 114.995 327.015L56.4785 290.86C54.0778 289.377 51.3112 288.591 48.4893 288.591H19.9277C9.45245 288.591 0.85954 280.536 0 270.283V0H355.552Z";

const footerClipPath = `path('${FOOTER_SHAPE_PATH}')`;

const pageLinks = [
  { href: "#tech", fr: "Stack", en: "Stack" },
  { href: "#projets", fr: "Projets", en: "Projects" },
  { href: "#parcours", fr: "Parcours", en: "Career" },
] as const;

const networkLinks = [
  { href: "https://www.linkedin.com/in/ioni-letellier/", label: "LinkedIn", external: true },
  { href: "https://github.com/IoniLTR", label: "GitHub", external: true },
  { href: "mailto:ioni.letell@gmail.com", label: "Email", external: false },
] as const;

const FOOTER_TEXT = {
  fr: {
    pagesHeading: "Pages",
    pagesAria: "Pages principales",
    networksHeading: "Reseaux",
    networksAria: "Reseaux sociaux",
    slogan: "BUT3 MMI option DWDI, alternant développeur web chez Ze-com.",
    projectsLink: "Projets",
    contactLink: "Contact",
  },
  en: {
    pagesHeading: "Pages",
    pagesAria: "Main pages",
    networksHeading: "Networks",
    networksAria: "Social networks",
    slogan: "3rd-year MMI student, DWDI track, work-study web developer at Ze-com.",
    projectsLink: "Projects",
    contactLink: "Contact",
  },
} as const;

type FooterText = {
  pagesHeading: string;
  pagesAria: string;
  networksHeading: string;
  networksAria: string;
  slogan: string;
  projectsLink: string;
  contactLink: string;
};
const techMarqueeLogos = [
  "/images/tech/nextjs.svg",
  "/images/tech/React.svg",
  "/images/tech/typescript.svg",
  "/images/tech/javascript.svg",
  "/images/tech/tailwindcss.svg",
  "/images/tech/nodejs.svg",
  "/images/tech/docker.svg",
  "/images/tech/git.svg",
  "/images/tech/MongoDB.svg",
  "/images/tech/sqlite.svg",
  "/images/tech/postgresql.svg",
  "/images/tech/figma.svg",
  "/images/tech/laravel.svg",
  "/images/tech/Three.js.svg",
] as const;

export default function Footer() {
  const { isEn } = useLanguage();
  const text = isEn ? FOOTER_TEXT.en : FOOTER_TEXT.fr;

  return (
    <footer id="footer" className="relative isolate z-0 w-full overflow-hidden px-2 pb-3 pt-0 sm:px-4 lg:px-0">
      <MobileFooter isEn={isEn} text={text} />
      <DesktopFooter isEn={isEn} text={text} />
    </footer>
  );
}

type FooterSectionProps = {
  isEn: boolean;
  text: FooterText;
};

function MobileFooter({ isEn, text }: FooterSectionProps) {
  return (
    <div className="mx-auto flex w-full max-w-[390px] min-[426px]:max-w-[92%] flex-col items-center gap-3 min-[426px]:gap-[3.2vw] px-[17px] min-[426px]:px-[4%] min-[1025px]:hidden">
      <MobileFooterPanel
        gradientId="footer-mobile-edge-top"
        path={MOBILE_FOOTER_TOP_SHAPE_PATH}
        panelWidth={356}
        panelHeight={452}
      >
        <div className="pointer-events-none absolute inset-0 z-30">
          <div className="flex w-full justify-center pt-7 min-[426px]:pt-[8%]">
            <a href="#home" className="pointer-events-auto">
              <Image
                src="/images/logos/ILTR-WHITE.webp"
                alt="ILTR"
                width={440}
                height={118}
                className="h-auto w-[108px] min-[426px]:w-[32%] object-contain"
                priority={false}
              />
            </a>
          </div>

          <p
            className="absolute inset-x-0 top-[102px] min-[426px]:top-[27%] mx-auto w-[70%] min-[426px]:w-[60%] text-center text-[rgb(var(--c4))]/46"
            style={{
              fontFamily: "var(--font-main)",
              fontSize: "clamp(11px, 2.25vw, 20px)",
              letterSpacing: "0.02em",
              lineHeight: 1.02,
            }}
          >
            {text.slogan}
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[20px] min-[426px]:bottom-[6%] z-10 overflow-hidden bg-transparent">
          <div className="footer-tech-marquee-track py-2.5 min-[426px]:py-[2.2%]" aria-hidden="true">
            {[0, 1].map((group) => (
              <div key={`mobile-tech-top-${group}`} className="footer-tech-marquee-group flex items-center gap-6 min-[426px]:gap-[6%] px-5 min-[426px]:px-[6%]">
                {techMarqueeLogos.map((logo) => (
                  <div key={`${group}-${logo}`} className="relative h-8 w-8 min-[426px]:h-[min(5.1vw,44px)] min-[426px]:w-[min(5.1vw,44px)] shrink-0 opacity-90">
                    <Image src={logo} alt="" fill sizes="(max-width: 425px) 32px, (max-width: 1024px) 5.1vw, 44px" className="object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <FooterCharacterReveal />
      </MobileFooterPanel>

      <MobileFooterPanel
        gradientId="footer-mobile-edge-bottom"
        path={MOBILE_FOOTER_BOTTOM_SHAPE_PATH}
        panelWidth={356}
        panelHeight={330}
      >
        <div className="pointer-events-auto absolute inset-x-0 top-[48px] min-[426px]:top-[18%] z-30 grid grid-cols-2 px-5 min-[426px]:px-[6%]">
          <nav aria-label={text.pagesAria} className="justify-self-start text-left">
            <p
              className="uppercase text-[rgb(var(--c2))]/86"
              style={{ fontFamily: "var(--font-alt)", fontSize: "clamp(12px, 1.45vw, 17px)", letterSpacing: "0.08em" }}
            >
              {text.pagesHeading}
            </p>
            <ul className="mt-1 flex flex-col gap-0.5">
              {pageLinks.map((link) => (
                <li key={`mobile-${link.href}`}>
                  <FooterAnimatedTextLink href={link.href} label={isEn ? link.en : link.fr} fontSize="clamp(14px, 2.4vw, 23px)" />
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={text.networksAria} className="justify-self-end text-right">
            <p
              className="uppercase text-[rgb(var(--c2))]/86"
              style={{ fontFamily: "var(--font-alt)", fontSize: "clamp(12px, 1.45vw, 17px)", letterSpacing: "0.08em" }}
            >
              {text.networksHeading}
            </p>
            <ul className="mt-1 flex flex-col gap-0.5">
              {networkLinks.map((link) => (
                <li key={`mobile-network-${link.href}`}>
                  <FooterAnimatedTextLink
                    href={link.href}
                    label={link.label}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    fontSize="clamp(14px, 2.4vw, 23px)"
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pointer-events-auto absolute inset-x-0 bottom-16 min-[426px]:bottom-[14%] z-30 px-5 min-[426px]:px-[6%]">
          <div className="flex items-center justify-between">
            <p
              className="uppercase text-[rgb(var(--c2))]/72"
              style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.07em", fontSize: "clamp(10px, 1.25vw, 14px)" }}
            >
              (c) 2026 Ioni Letellier
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#projets"
                className="uppercase text-[rgb(var(--c2))]/72 transition-opacity duration-200 hover:opacity-60"
                style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.07em", fontSize: "clamp(10px, 1.25vw, 14px)" }}
              >
                {text.projectsLink}
              </a>
              <a
                href="#contact"
                className="uppercase text-[rgb(var(--c2))]/72 transition-opacity duration-200 hover:opacity-60"
                style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.07em", fontSize: "clamp(10px, 1.25vw, 14px)" }}
              >
                {text.contactLink}
              </a>
            </div>
          </div>
        </div>
      </MobileFooterPanel>
    </div>
  );
}

function DesktopFooter({ isEn, text }: FooterSectionProps) {
  return (
    <div className="hidden min-[1025px]:block">
      <div className="mx-auto w-full max-w-[1465px]">
        <div className="relative min-h-[clamp(340px,56vw,840px)] w-full">
          <svg
            width="1465"
            height="840"
            viewBox="0 0 1465 840"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 h-full w-full pointer-events-none z-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={FOOTER_SHAPE_PATH} fill="rgba(0,0,0,0.01)" style={{ filter: "var(--glass-filter-shadow)" }} />
          </svg>

          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              clipPath: footerClipPath,
              backgroundColor: "var(--glass-bg-desktop)",
              backdropFilter: "var(--footer-glass-blur)",
              WebkitBackdropFilter: "var(--footer-glass-blur)",
            }}
          />

          <svg
            width="1465"
            height="840"
            viewBox="0 0 1465 840"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 h-full w-full pointer-events-none z-20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="footer-glass-edge-gradient-top" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.9" />
                <stop offset="50%" stopColor="rgb(var(--c2))" stopOpacity="0" />
                <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path d={FOOTER_SHAPE_PATH} fill="none" stroke="url(#footer-glass-edge-gradient-top)" strokeWidth="2" />
          </svg>

          <div className="pointer-events-none absolute inset-0 z-30">
            <div className="flex w-full justify-center pt-[clamp(20px,4.2vw,60px)] lg:pt-[clamp(24px,2.8vw,62px)]">
              <a href="#home" className="pointer-events-auto">
                <Image
                  src="/images/logos/ILTR-WHITE.webp"
                  alt="ILTR"
                  width={440}
                  height={118}
                  className="h-auto w-[clamp(130px,18vw,260px)] lg:w-[clamp(190px,14.5vw,320px)] object-contain"
                  priority={false}
                />
              </a>
            </div>

            <div className="absolute inset-x-0 top-[clamp(104px,20vw,300px)] lg:top-[clamp(118px,14vw,252px)] grid grid-cols-2 px-[clamp(22px,9.2vw,152px)] lg:px-[clamp(38px,6vw,128px)]">
              <nav aria-label={text.pagesAria} className="justify-self-start text-left">
                <p
                  className="uppercase text-[rgb(var(--c2))]/90"
                  style={{ fontFamily: "var(--font-alt)", fontSize: "clamp(12px,1.12vw,18px)", letterSpacing: "0.09em" }}
                >
                  {text.pagesHeading}
                </p>
                <ul className="mt-[clamp(4px,0.85vw,12px)] flex flex-col gap-0.5">
                  {pageLinks.map((link) => (
                    <li key={link.href}>
                      <FooterAnimatedTextLink href={link.href} label={isEn ? link.en : link.fr} />
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={text.networksAria} className="justify-self-end text-right">
                <p
                  className="uppercase text-[rgb(var(--c2))]/90"
                  style={{ fontFamily: "var(--font-alt)", fontSize: "clamp(12px,1.12vw,18px)", letterSpacing: "0.09em" }}
                >
                  {text.networksHeading}
                </p>
                <ul className="mt-[clamp(4px,0.85vw,12px)] flex flex-col gap-0.5">
                  {networkLinks.map((link) => (
                    <li key={link.href}>
                      <FooterAnimatedTextLink
                        href={link.href}
                        label={link.label}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <p
            className="pointer-events-none absolute left-1/2 top-[57%] z-[15] w-[min(70%,860px)] lg:w-[min(68%,980px)] -translate-x-1/2 -translate-y-1/2 text-center text-[rgb(var(--c4))]/42"
            style={{
              fontFamily: "var(--font-main)",
              fontSize: "clamp(30px,3.1vw,60px)",
              letterSpacing: "0.03em",
              lineHeight: 0.98,
            }}
          >
            {text.slogan}
          </p>

          <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden" style={{ clipPath: footerClipPath }}>
            <div className="absolute inset-x-0 bottom-[clamp(86px,12vw,178px)] lg:bottom-[clamp(84px,8.6vw,168px)] overflow-hidden bg-transparent">
              <div className="footer-tech-marquee-track py-[clamp(10px,1.25vw,16px)] lg:py-[clamp(11px,0.95vw,18px)]" aria-hidden="true">
                {[0, 1].map((group) => (
                  <div
                    key={`tech-group-${group}`}
                    className="footer-tech-marquee-group flex items-center gap-[clamp(30px,4vw,66px)] lg:gap-[clamp(44px,3.6vw,80px)] px-[clamp(24px,3.8vw,56px)] lg:px-[clamp(34px,2.8vw,64px)]"
                  >
                    {techMarqueeLogos.map((logo) => (
                      <div
                        key={`${group}-${logo}`}
                        className="relative h-[clamp(32px,3.8vw,56px)] w-[clamp(32px,3.8vw,56px)] lg:h-[clamp(44px,2.8vw,68px)] lg:w-[clamp(44px,2.8vw,68px)] shrink-0 opacity-90"
                      >
                        <Image
                          src={logo}
                          alt=""
                          fill
                          sizes="(max-width: 1023px) 42px, (max-width: 2000px) 3.1vw, 68px"
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <FooterCharacterReveal>
            <div className="pointer-events-auto mx-auto w-full max-w-[1465px] px-[clamp(14px,2.5vw,34px)]">
              <div className="flex items-center justify-between">
                <p
                  className="uppercase text-[rgb(var(--c2))]/70"
                  style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.09em", fontSize: "clamp(8px,0.72vw,12px)" }}
                >
                  (c) 2026 Ioni Letellier
                </p>
                <div className="flex items-center gap-[clamp(8px,1.1vw,16px)]">
                  <a
                    href="#projets"
                    className="uppercase text-[rgb(var(--c2))]/70 transition-opacity duration-200 hover:opacity-60"
                    style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.09em", fontSize: "clamp(8px,0.72vw,12px)" }}
                  >
                    {text.projectsLink}
                  </a>
                  <a
                    href="#contact"
                    className="uppercase text-[rgb(var(--c2))]/70 transition-opacity duration-200 hover:opacity-60"
                    style={{ fontFamily: "var(--font-alt)", letterSpacing: "0.09em", fontSize: "clamp(8px,0.72vw,12px)" }}
                  >
                    {text.contactLink}
                  </a>
                </div>
              </div>
            </div>
          </FooterCharacterReveal>
        </div>
      </div>
    </div>
  );
}

type MobileFooterPanelProps = {
  children: ReactNode;
  gradientId: string;
  path: string;
  panelWidth: number;
  panelHeight: number;
};

function MobileFooterPanel({ children, gradientId, path, panelWidth, panelHeight }: MobileFooterPanelProps) {
  const viewBox = `0 0 ${panelWidth} ${panelHeight}`;
  const maskSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${panelWidth} ${panelHeight}' preserveAspectRatio='none'><path d='${path}' fill='white'/></svg>`;
  const panelMaskImage = `url("data:image/svg+xml;utf8,${encodeURIComponent(maskSvg)}")`;

  return (
    <div className="relative w-full max-w-[356px] min-[426px]:max-w-[88%]" style={{ aspectRatio: `${panelWidth} / ${panelHeight}` }}>
      <svg
        width={String(panelWidth)}
        height={String(panelHeight)}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full pointer-events-none z-0"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={path} fill="rgba(0,0,0,0.01)" style={{ filter: "var(--glass-filter-shadow)" }} />
      </svg>

      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundColor: "var(--glass-bg-desktop)",
          backdropFilter: "var(--footer-glass-blur)",
          WebkitBackdropFilter: "var(--footer-glass-blur)",
          maskImage: panelMaskImage,
          WebkitMaskImage: panelMaskImage,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      />

      <svg
        width={String(panelWidth)}
        height={String(panelHeight)}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full pointer-events-none z-20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.9" />
            <stop offset="55%" stopColor="rgb(var(--c2))" stopOpacity="0" />
            <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" />
      </svg>

      <div
        className="absolute inset-0 z-30 overflow-hidden"
        style={{
          maskImage: panelMaskImage,
          WebkitMaskImage: panelMaskImage,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}

type FooterAnimatedTextLinkProps = {
  href: string;
  label: string;
  target?: "_blank";
  rel?: string;
  fontSize?: string;
};

function FooterAnimatedTextLink({ href, label, target, rel, fontSize = "clamp(16px,1.6vw,30px)" }: FooterAnimatedTextLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="footer-roll-link pointer-events-auto inline-flex uppercase text-[rgb(var(--c2))]"
      style={{ fontFamily: "var(--font-main)", fontSize, lineHeight: 1 }}
    >
      {label.split("").map((char, index) => (
        <span key={`${label}-${index}`} className="footer-roll-char">
          <span className="footer-roll-top">{char === " " ? "\u00A0" : char}</span>
          <span className="footer-roll-bottom">{char === " " ? "\u00A0" : char}</span>
        </span>
      ))}
    </a>
  );
}
