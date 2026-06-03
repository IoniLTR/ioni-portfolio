"use client";

import React, { memo, useRef } from "react";
import Image from "next/image";
import { 
    motion, useScroll, useSpring, useTransform, 
    useVelocity, useAnimationFrame, useMotionValue 
} from "framer-motion";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

// --- 1. CONFIGURATION ---
const PATH_TOP = "M317 100.465C316.982 100.407 315.247 94.9707 313.226 92.8594C311.194 90.737 308.29 88.4374 305.388 85.2539C302.485 82.0707 302.457 82.4617 301.469 79.9482C300.405 77.2438 300.598 72.3418 300.598 72.3418V6.36816C300.599 6.33109 300.737 2.64713 299.582 1.41504C298.424 0.182343 290.646 0.00241089 290.583 0H10C4.47726 0 0 4.47715 0 10V75.5264C0.0738831 77.1365 0.283569 79.1848 0.84668 80.6172C1.83536 83.1312 1.86301 82.7405 4.76562 85.9238C7.66837 89.1074 10.5715 91.4069 12.6035 93.5293C14.6261 95.6419 16.3618 101.084 16.3779 101.135V201.6C16.3713 201.621 14.6317 207.087 12.6035 209.205C10.5715 211.327 7.66843 213.627 4.76562 216.811C1.86285 219.994 1.83533 219.603 0.84668 222.117C0.283966 223.548 0.0740356 225.595 0 227.204V291.395C0 296.917 4.47717 301.395 10 301.395L290.583 301.395C290.646 301.393 298.426 301.213 299.582 299.979C300.737 298.747 300.599 295.065 300.598 295.027V229.053C300.596 229 300.411 224.137 301.469 221.447C302.457 218.934 302.485 219.324 305.388 216.141C308.29 212.957 311.194 210.658 313.226 208.535C315.257 206.412 317 200.93 317 200.93V100.465Z";
const PATH_BOT = "M0 100.465C0.0118365 100.428 1.74938 94.9748 3.77441 92.8594C5.80641 90.737 8.70954 88.4374 11.6123 85.2539C14.515 82.0704 14.5426 82.4612 15.5312 79.9473C16.5946 77.2427 16.4023 72.3418 16.4023 72.3418L16.4023 6.36816C16.402 6.35962 16.2583 2.65192 17.418 1.41504C18.2894 0.486755 22.9149 0.15567 25.1738 0.0478516L26.417 0H307C312.523 0 317 4.47715 317 10V75.5264C316.926 77.1365 316.716 79.1849 316.153 80.6172C315.165 83.1311 315.137 82.7404 312.234 85.9238C309.332 89.1074 306.428 91.4069 304.396 93.5293C302.371 95.6445 300.634 101.097 300.622 101.135V201.6C300.634 201.637 302.371 207.09 304.396 209.205C306.428 211.327 309.332 213.627 312.234 216.811C315.137 219.994 315.165 219.603 316.153 222.117C316.716 223.549 316.926 225.595 317 227.205V291.395C317 296.917 312.523 301.395 307 301.395L26.417 301.395C26.3544 301.393 18.5745 301.213 17.418 299.979C16.2629 298.747 16.4009 295.065 16.4023 295.027L16.4023 229.053C16.4036 229.02 16.5912 224.143 15.5312 221.447C14.5426 218.933 14.5152 219.324 11.6123 216.141C8.70947 212.957 5.8064 210.658 3.77441 208.535C1.74245 206.413 0 200.93 0 200.93L0 100.465Z";

type TechItem = {
    name: string;
    image: string;
    rating: number;
};

const TOP_TECH: TechItem[] = [
    { name: "Next.js", image: "/images/tech/nextjs.svg", rating: 3.5 },
    { name: "React", image: "/images/tech/React.svg", rating: 3.5 },
    { name: "Three.js", image: "/images/tech/Three.js.svg", rating: 3 },
    { name: "JavaScript", image: "/images/tech/javascript.svg", rating: 4 },
    { name: "TypeScript", image: "/images/tech/typescript.svg", rating: 4 },
    { name: "CSS", image: "/images/tech/css_old.svg", rating: 5 },
    { name: "WordPress", image: "/images/tech/wordpress.svg", rating: 5 },
    { name: "Framer", image: "/images/tech/framer.svg", rating: 4 },
    { name: "Shopify", image: "/images/tech/shopify.svg", rating: 4 },
    { name: "Figma", image: "/images/tech/figma.svg", rating: 3.5 },
    { name: "Adobe", image: "/images/tech/adobe.svg", rating: 3.5 },
    { name: "Tailwind", image: "/images/tech/tailwindcss.svg", rating: 4 },
];

const BOTTOM_TECH: TechItem[] = [
    { name: "Laravel", image: "/images/tech/laravel.svg", rating: 3.5 },
    { name: "Node.js", image: "/images/tech/nodejs.svg", rating: 3.5 },
    { name: "CSharp", image: "/images/tech/csharp.svg", rating: 2.5 },
    { name: "PHP", image: "/images/tech/Php.svg", rating: 4.5 },
    { name: "MySQL", image: "/images/tech/MySQL.svg", rating: 4 },
    { name: "PostgreSQL", image: "/images/tech/postgresql.svg", rating: 3.5 },
    { name: "SQLite", image: "/images/tech/sqlite.svg", rating: 3.5 },
    { name: "MongoDB", image: "/images/tech/MongoDB.svg", rating: 3 },
    { name: "Neo4j", image: "/images/tech/New4j.svg", rating: 4 },
    { name: "APIs REST", image: "/images/tech/rest-api.svg", rating: 3.5 },
    { name: "Drupal", image: "/images/tech/drupal.svg", rating: 4 },
    { name: "Linux", image: "/images/tech/linux.svg", rating: 4 },
    { name: "Git", image: "/images/tech/git.svg", rating: 4 },
    { name: "Docker", image: "/images/tech/docker.svg", rating: 3.5 },
];

// --- 2. SOUS-COMPOSANTS OPTIMISÉS ---

const Star = memo(({ fillState }: { fillState: "full" | "half" | "empty" }) => (
    <svg viewBox="-5 -5 110 110" width="26" height="26" aria-hidden="true" className="overflow-visible">
        {fillState === "empty" && <use href="#star-poly" fill="rgba(var(--c2),0.15)" />}
        {fillState === "full" && <use href="#star-poly" fill="var(--chart-5)" />}
        {fillState === "half" && (
            <>
                <use href="#star-poly" fill="rgba(var(--c2),0.15)" />
                <use href="#star-poly" fill="var(--chart-5)" clipPath="url(#star-clip-half)" />
            </>
        )}
    </svg>
));
Star.displayName = "Star";

const TechCard = memo(({ tech, path, pathId, gradientId }: { tech: TechItem, path: string, pathId: string, gradientId: string }) => (
    <li className="tech-card group relative shrink-0 list-none transition-transform duration-300 active:scale-95 w-[160px] h-[155px] sm:w-[220px] sm:h-[210px] lg:w-[317px] lg:h-[302px]">
        <div className="tech-card-shell absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[317px] h-[302px] origin-center scale-[0.5] sm:scale-[0.7] lg:scale-100">
            
            <div 
                className="absolute inset-0 z-10"
                style={{ 
                    clipPath: `path('${path}')`,
                    backgroundColor: "var(--glass-bg-desktop)",
                    backdropFilter: "var(--glass-blur)",
                    WebkitBackdropFilter: "var(--glass-blur)"
                }} 
            />
            
            <svg className="absolute inset-0 pointer-events-none z-20" width="317" height="302">
                <use href={`#${pathId}`} fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div className="relative z-30 w-full h-full flex flex-col items-center justify-center pointer-events-none">
                <div className="relative h-20 w-20 transition-all duration-500 ease-out -translate-y-14 scale-90 lg:translate-y-0 lg:scale-100 lg:group-hover:-translate-y-14 lg:group-hover:scale-90">
                    <Image src={tech.image} alt={tech.name} fill className="object-contain" sizes="80px" />
                </div>
                
                <div className="tech-card-info absolute bottom-10 flex flex-col items-center opacity-100 translate-y-0 transition-all duration-500 ease-out lg:opacity-0 lg:translate-y-8 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                    <h3 className="text-[18px] font-black tracking-widest text-foreground mb-4 uppercase">{tech.name}</h3>
                    <div className="flex gap-[8px]">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} fillState={tech.rating >= i ? "full" : tech.rating >= i - 0.5 ? "half" : "empty"} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </li>
));
TechCard.displayName = "TechCard";

const VelocityWrapper = ({ children, baseVelocity = 2, className = "flex" }: { children: React.ReactNode, baseVelocity?: number, className?: string }) => {
    const baseX = useMotionValue(0);
    const momentum = useRef(0);
    const isPanning = useRef(false);

    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
    
    const wrap = (min: number, max: number, v: number) => {
        const rangeSize = max - min;
        return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
    };

    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

    useAnimationFrame((_, delta) => {
        let moveBy = (baseVelocity + momentum.current) * (delta / 1000);
        moveBy += moveBy * velocityFactor.get();
        
        if (!isPanning.current) {
            baseX.set(baseX.get() + moveBy);
            momentum.current *= 0.96; 
            if (Math.abs(momentum.current) < 0.01) momentum.current = 0;
        }
    });

    return (
        <div className={`overflow-hidden whitespace-nowrap w-full py-2 sm:py-0 ${className}`}>
            <motion.ul 
                className="flex flex-row shrink-0 cursor-grab active:cursor-grabbing select-none" 
                style={{ x }}
                onPanStart={() => { isPanning.current = true; momentum.current = 0; }}
                onPan={(_, info) => { baseX.set(baseX.get() + info.delta.x * 0.05); }}
                onPanEnd={(_, info) => { isPanning.current = false; momentum.current = info.velocity.x * 0.02; }}
            >
                <div className="flex flex-row gap-4 sm:gap-6 lg:gap-8 shrink-0 pr-4 sm:pr-6 lg:pr-8">{children}</div>
                <div className="flex flex-row gap-4 sm:gap-6 lg:gap-8 shrink-0 pr-4 sm:pr-6 lg:pr-8" aria-hidden="true">{children}</div>
            </motion.ul>
        </div>
    );
};

// --- 3. COMPOSANT PRINCIPAL ---

export default function Tech() {
    const { isEn } = useLanguage();
    return (
        <section className="flex flex-col w-full overflow-hidden relative">
            
            <div className="sr-only">
                <h2>{isEn ? "My Technical Skills and Technologies" : "Mes Compétences Techniques et Technologies"}</h2>
                <ul>
                    {[...TOP_TECH, ...BOTTOM_TECH].map(tech => (
                        <li key={tech.name}>
                            {isEn
                                ? `${tech.name} - Proficiency: ${tech.rating} out of 5`
                                : `${tech.name} - Maîtrise : ${tech.rating} sur 5`}
                        </li>
                    ))}
                </ul>
            </div>

            <svg className="absolute w-0 h-0" aria-hidden="true">
                <defs>
                    <linearGradient id="glass-edge-top" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.9" />
                    </linearGradient>
                    <linearGradient id="glass-edge-bot" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.1" />
                    </linearGradient>
                    
                    <path id="path-border-top" d={PATH_TOP} />
                    <path id="path-border-bot" d={PATH_BOT} />

                    <polygon id="star-poly" points="50,6 61,38 95,38 67,58 77,90 50,71 23,90 33,58 5,38 39,38" />
                    <clipPath id="star-clip-half"><rect x="-5" y="-5" width="55" height="110" /></clipPath>
                </defs>
            </svg>
            
            <div aria-hidden="true" className="w-full flex flex-col">
                
                {/* === HAUT : PC === */}
                <VelocityWrapper baseVelocity={-2} className="hidden lg:flex">
                    {TOP_TECH.map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_TOP} pathId="path-border-top" gradientId="glass-edge-top" />
                    ))}
                </VelocityWrapper>

                {/* === HAUT : Mobile === */}
                <VelocityWrapper baseVelocity={-2} className="flex lg:hidden">
                    {TOP_TECH.slice(0, 6).map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_TOP} pathId="path-border-top" gradientId="glass-edge-top" />
                    ))}
                </VelocityWrapper>
                <VelocityWrapper baseVelocity={2.5} className="flex lg:hidden">
                    {TOP_TECH.slice(6).map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_TOP} pathId="path-border-top" gradientId="glass-edge-top" />
                    ))}
                </VelocityWrapper>

                {/* === TEXTE CENTRAL === */}
                <div className="w-full pointer-events-none my-4 lg:my-8">
                    <VelocityWrapper baseVelocity={1.5}>
                        {/* Modification ici : text-foreground remplacé par text-[rgb(var(--c4))] */}
                        <span className="text-[50px] sm:text-[50px] md:text-[100px] text-[rgb(var(--c4))] uppercase">
                            TECHNOLOGIES &lt;/&gt; TECHNOLOGIES &lt;/&gt; TECHNOLOGIES &lt;/&gt;
                        </span>
                    </VelocityWrapper>
                </div>

                {/* === BAS : PC === */}
                <VelocityWrapper baseVelocity={2.5} className="hidden lg:flex">
                    {BOTTOM_TECH.map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_BOT} pathId="path-border-bot" gradientId="glass-edge-bot" />
                    ))}
                </VelocityWrapper>

                {/* === BAS : Mobile === */}
                <VelocityWrapper baseVelocity={-2.5} className="flex lg:hidden">
                    {BOTTOM_TECH.slice(0, 7).map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_BOT} pathId="path-border-bot" gradientId="glass-edge-bot" />
                    ))}
                </VelocityWrapper>
                <VelocityWrapper baseVelocity={2} className="flex lg:hidden">
                    {BOTTOM_TECH.slice(7).map((tech) => (
                        <TechCard key={tech.name} tech={tech} path={PATH_BOT} pathId="path-border-bot" gradientId="glass-edge-bot" />
                    ))}
                </VelocityWrapper>

            </div>
        </section>
    );
}
