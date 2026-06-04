"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/app/components/i18n/LanguageProvider';

const BIOGRAPHY_TEXT = {
    fr: {
        sectionAria: "Biographie — Ioni Letellier",
        title: "BUT3 MMI DWDI — DEVELOPPEUR WEB EN ALTERNANCE",
        block1Title: "ALTERNANT\nÀ L'AGENCE ZE COM",
        block1Description: "En BAC Pro SN, je faisais du réseau — mais j'étais trop en coulisse des créations web qui m'attiraient. J'ai choisi le BUT MMI pour créer concrètement : concevoir des interfaces, développer des outils, laisser une trace visible.",
        contactCta: "ME CONTACTER",
        contactAria: "Me contacter",
        block2Title: "AU POSTE DE\nDEVELOPPEUR WEB",
        block2Description: "Ce qui m'anime : transformer un besoin flou en quelque chose qui fonctionne. La suite ? Un Master Data Science & IA — pour aller plus loin que le code et avoir un impact direct sur la performance des entreprises.",
        cvCta: "TÉLÉCHARGER MON CV",
        cvAria: "Télécharger mon CV",
        portraitAlt: "Ioni Letellier",
        alterPortraitAlt: "Alter-ego d'Ioni Letellier",
    },
    en: {
        sectionAria: "Biography — Ioni Letellier",
        title: "3RD-YEAR MMI DWDI — WORK-STUDY WEB DEVELOPER",
        block1Title: "WORK-STUDY\nAT ZE COM AGENCY",
        block1Description: "In high school, I studied networking — but I was always on the sidelines of the web creations that fascinated me. I chose MMI to actually build things: design interfaces, develop tools, leave something visible behind.",
        contactCta: "CONTACT ME",
        contactAria: "Contact me",
        block2Title: "AS A\nWEB DEVELOPER",
        block2Description: "What drives me: turning a vague need into something that actually works. Next step: a Master's in Data Science & AI — to go beyond development and drive real business impact.",
        cvCta: "DOWNLOAD MY RESUME",
        cvAria: "Download my resume",
        portraitAlt: "Ioni Letellier",
        alterPortraitAlt: "Ioni Letellier's alter ego",
    },
} as const;

export default function Biographie() {
    const { isEn } = useLanguage();
    const text = isEn ? BIOGRAPHY_TEXT.en : BIOGRAPHY_TEXT.fr;
    const sectionRef = useRef<HTMLElement>(null);
    const imageBottomFadeMask = {
        WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 20%, black 100%)",
        maskImage: "linear-gradient(to top, transparent 0%, black 20%, black 100%)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%"
    } as const;

    // Desktop : animation globale lente (écrans lg+)
    const { scrollYProgress: scrollGlobal } = useScroll({
        target: sectionRef,
        offset: ["0 1", "1 0.8"]
    });
    const xLeftDesktop = useTransform(scrollGlobal, [0, 1], ["-8vw", "0vw"]);
    const xRightDesktop = useTransform(scrollGlobal, [0, 1], ["8vw", "0vw"]);
    const opacityDesktop = useTransform(scrollGlobal, [0, 0.35, 1], [1, 1, 1]);

    // Mobile : scroll sur la section entière, animations séquentielles
    const { scrollYProgress: scrollMobile } = useScroll({
        target: sectionRef,
        offset: ["0 1", "1 0"]
    });
    const xBlock1Left = useTransform(scrollMobile, [0, 0.42], ["-20%", "0%"]);
    const xBlock1Right = useTransform(scrollMobile, [0, 0.42], ["20%", "0%"]);
    const xBlock2Right = useTransform(scrollMobile, [0.15, 0.57], ["20%", "0%"]);
    const xBlock2Left = useTransform(scrollMobile, [0.15, 0.57], ["-20%", "0%"]);

    return (
        <section
            ref={sectionRef}
            aria-label={text.sectionAria}
            className="relative flex min-h-screen w-full overflow-hidden items-center justify-center py-20 pb-32"
        >
            {/* ── Images de fond Desktop (xl+) ── */}
            <div className="absolute inset-x-0 bottom-[-5%] z-0 hidden w-full justify-between pointer-events-none xl:flex" aria-hidden="true">
                <motion.img
                    src="/images/biographie/alter-io-cote-rapproche.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={600} height={900}
                    className="h-[80vh] w-auto max-w-[40%] object-contain object-left-bottom mix-blend-screen"
                    style={{ ...imageBottomFadeMask, x: xLeftDesktop, opacity: opacityDesktop }}
                />
                <motion.img
                    src="/images/biographie/ioni-cote.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={600} height={900}
                    className="h-[80vh] w-auto max-w-[40%] object-contain object-right-bottom mix-blend-screen"
                    style={{ ...imageBottomFadeMask, x: xRightDesktop, opacity: opacityDesktop }}
                />
            </div>

            {/* ── Images de fond Tablette (lg) ── */}
            <div className="absolute inset-x-0 bottom-[-5%] z-0 hidden h-[85vh] justify-between pointer-events-none lg:flex xl:hidden" aria-hidden="true">
                <motion.img
                    src="/images/biographie/alter-io-cote-rapproche.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={400} height={700}
                    className="h-full w-[45%] object-contain object-left-bottom"
                    style={{ ...imageBottomFadeMask, x: xLeftDesktop, opacity: opacityDesktop }}
                />
                <motion.img
                    src="/images/biographie/ioni-cote.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={400} height={700}
                    className="h-full w-[45%] object-contain object-right-bottom"
                    style={{ ...imageBottomFadeMask, x: xRightDesktop, opacity: opacityDesktop }}
                />
            </div>

            {/* ── Contenu principal ── */}
            <div className="relative z-10 flex w-full max-w-[1240px] flex-col items-center gap-8 lg:gap-12 px-0 lg:px-6">

                {/* En-tête */}
                <header className="flex flex-col items-center text-center px-4">
                    <h2
                        className="font-black uppercase leading-[0.85] text-[rgb(var(--c4))] drop-shadow-[0_2px_15px_rgba(var(--c1),0.8)] text-[clamp(38px,10vw,130px)]"
                        style={{ fontFamily: 'var(--font-main)' }}
                    >
                        IONI LETELLIER
                    </h2>
                    <p
                        className="mt-2 lg:mt-4 font-black uppercase tracking-wide text-[rgb(var(--c2))] drop-shadow-md text-[clamp(13px,3.5vw,42px)] lg:text-[clamp(18px,2.1vw,42px)]"
                        style={{ fontFamily: 'var(--font-main)' }}
                    >
                        {text.title}
                    </p>
                </header>

                {/* Blocs d'info */}
                <div className="flex w-full flex-col gap-[70px] sm:gap-[100px] md:gap-[130px] lg:grid lg:grid-cols-2 lg:gap-24 xl:px-8 overflow-hidden lg:overflow-visible mt-8 sm:mt-10 lg:mt-4">

                    {/* ── BLOC 1 : Alternant ── */}
                    <article className="flex flex-col lg:flex-row items-center lg:items-end lg:justify-end gap-5 relative">

                        {/* Texte mobile */}
                        <motion.div
                            className="lg:hidden flex flex-col items-start text-left gap-3 sm:gap-4 w-full relative z-10 px-4"
                            style={{ x: xBlock1Left }}
                        >
                            <h3
                                className="leading-[1.05] font-black uppercase text-[rgb(var(--c2))] drop-shadow-sm text-[clamp(20px,5.8vw,48px)]"
                                style={{ fontFamily: 'var(--font-main)' }}
                            >
                                {text.block1Title.split('\n')[0]}<br />{text.block1Title.split('\n')[1]}
                            </h3>
                            <p
                                className="font-medium text-[rgb(var(--c2))]/90 leading-[1.55] drop-shadow-sm text-[clamp(12px,3.2vw,22px)] w-[58%] sm:w-[55%]"
                                style={{ fontFamily: 'var(--font-alt)' }}
                            >
                                {text.block1Description}
                            </p>
                            <a href="#contact" className="mt-1 inline-block relative z-20">
                                <button
                                    className="group flex items-center justify-center gap-2 glass-form-submit rounded-full px-5 py-2.5 sm:px-6 sm:py-3 font-black uppercase text-[rgb(var(--c2))] transition-transform duration-300 hover:scale-[1.02] text-[clamp(11px,3vw,20px)]"
                                    style={{ fontFamily: 'var(--font-main)' }}
                                    aria-label={text.contactAria}
                                >
                                    <span className="button-text-violet-gradient">{text.contactCta}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                </button>
                            </a>
                        </motion.div>

                        {/* Texte desktop (aria-hidden car doublon SEO) */}
                        <motion.div
                            className="hidden lg:flex flex-col items-end text-right gap-5 w-auto relative z-10"
                            style={{ x: xLeftDesktop, opacity: opacityDesktop }}
                            aria-hidden="true"
                        >
                            <h3
                                className="leading-[1.05] font-black uppercase text-[rgb(var(--c2))] drop-shadow-sm text-[clamp(28px,2.78vw,55px)]"
                                style={{ fontFamily: 'var(--font-main)' }}
                            >
                                {text.block1Title.split('\n')[0]}<br />{text.block1Title.split('\n')[1]}
                            </h3>
                            <p
                                className="font-medium text-[rgb(var(--c2))]/80 leading-relaxed drop-shadow-sm text-[clamp(14px,1.19vw,24px)] max-w-[clamp(240px,19.8vw,400px)]"
                                style={{ fontFamily: 'var(--font-alt)' }}
                            >
                                {text.block1Description}
                            </p>
                            <a href="#contact" className="mt-2 inline-block">
                                <button
                                    className="group flex items-center justify-center gap-3 glass-form-submit rounded-full px-8 py-3.5 font-black uppercase text-[rgb(var(--c2))] transition-transform duration-300 hover:scale-[1.02] text-[clamp(16px,1.32vw,26px)]"
                                    style={{ fontFamily: 'var(--font-main)' }}
                                >
                                    <span className="button-text-violet-gradient">{text.contactCta}</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                </button>
                            </a>
                        </motion.div>

                        {/* Image mobile bloc 1 */}
                        <motion.div
                            className="absolute right-0 top-0 lg:hidden w-[40%] sm:w-[38%] h-full pointer-events-none z-0"
                            style={{ x: xBlock1Right }}
                            aria-hidden="true"
                        >
                            <img
                                src="/images/biographie/ioni-cote.webp"
                                alt={text.portraitAlt}
                                loading="lazy"
                                decoding="async"
                                width={300} height={500}
                                className="w-full h-full object-contain object-right-bottom"
                                style={imageBottomFadeMask}
                            />
                        </motion.div>
                    </article>

                    {/* ── BLOC 2 : Développeur web ── */}
                    <article className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-start gap-5 relative">

                        {/* Image mobile bloc 2 */}
                        <motion.div
                            className="absolute left-0 top-0 lg:hidden w-[40%] sm:w-[38%] h-full pointer-events-none z-0"
                            style={{ x: xBlock2Left }}
                            aria-hidden="true"
                        >
                            <img
                                src="/images/biographie/alter-io-cote-rapproche.webp"
                                alt={text.alterPortraitAlt}
                                loading="lazy"
                                decoding="async"
                                width={300} height={500}
                                className="w-full h-full object-contain object-left-bottom mix-blend-screen"
                                style={imageBottomFadeMask}
                            />
                        </motion.div>

                        {/* Texte mobile */}
                        <motion.div
                            className="lg:hidden flex flex-col items-end text-right gap-3 sm:gap-4 w-full relative z-10 px-4"
                            style={{ x: xBlock2Right }}
                        >
                            <h3
                                className="leading-[1.05] font-black uppercase text-[rgb(var(--c2))] drop-shadow-sm text-[clamp(20px,5.8vw,48px)]"
                                style={{ fontFamily: 'var(--font-main)' }}
                            >
                                {text.block2Title.split('\n')[0]}<br />{text.block2Title.split('\n')[1]}
                            </h3>
                            <p
                                className="font-medium text-[rgb(var(--c2))]/90 leading-[1.55] drop-shadow-sm text-[clamp(12px,3.2vw,22px)] w-[58%] sm:w-[55%]"
                                style={{ fontFamily: 'var(--font-alt)' }}
                            >
                                {text.block2Description}
                            </p>
                            <a href="/images/biographie/CV_Ioni_Letellier.pdf" download className="mt-1 inline-block">
                                <button
                                    className="group flex items-center justify-center gap-2 glass-form-submit rounded-full px-5 py-2.5 sm:px-6 sm:py-3 font-black uppercase text-[rgb(var(--c2))] transition-transform duration-300 hover:scale-[1.02] text-[clamp(11px,3vw,20px)]"
                                    style={{ fontFamily: 'var(--font-main)' }}
                                    aria-label={text.cvAria}
                                >
                                    <span className="button-text-violet-gradient">{text.cvCta}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                </button>
                            </a>
                        </motion.div>

                        {/* Texte desktop (aria-hidden car doublon SEO) */}
                        <motion.div
                            className="hidden lg:flex flex-col items-start text-left gap-5 w-auto relative z-10"
                            style={{ x: xRightDesktop, opacity: opacityDesktop }}
                            aria-hidden="true"
                        >
                            <h3
                                className="leading-[1.05] font-black uppercase text-[rgb(var(--c2))] drop-shadow-sm text-[clamp(28px,2.78vw,55px)]"
                                style={{ fontFamily: 'var(--font-main)' }}
                            >
                                {text.block2Title.split('\n')[0]}<br />{text.block2Title.split('\n')[1]}
                            </h3>
                            <p
                                className="font-medium text-[rgb(var(--c2))]/80 leading-relaxed drop-shadow-sm text-[clamp(14px,1.19vw,24px)] max-w-[clamp(240px,19.8vw,400px)]"
                                style={{ fontFamily: 'var(--font-alt)' }}
                            >
                                {text.block2Description}
                            </p>
                            <a href="/images/biographie/CV_Ioni_Letellier.pdf" download className="mt-2 inline-block">
                                <button
                                    className="group flex items-center justify-center gap-3 glass-form-submit rounded-full px-8 py-3.5 font-black uppercase text-[rgb(var(--c2))] transition-transform duration-300 hover:scale-[1.02] text-[clamp(16px,1.32vw,26px)]"
                                    style={{ fontFamily: 'var(--font-main)' }}
                                >
                                    <span className="button-text-violet-gradient">{text.cvCta}</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                </button>
                            </a>
                        </motion.div>
                    </article>

                </div>
            </div>
        </section>
    );
}
