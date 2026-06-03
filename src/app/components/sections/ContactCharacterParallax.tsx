'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

type ContactCharacterParallaxProps = {
    sectionId?: string;
};

export default function ContactCharacterParallax({ sectionId = 'contact' }: ContactCharacterParallaxProps) {
    const motionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sectionElement = document.getElementById(sectionId);
        const motionElement = motionRef.current;

        if (!sectionElement || !motionElement) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            motionElement.style.transform = 'translate3d(0px, 0px, 0)';
            return;
        }

        let frameId: number | null = null;
        let currentX = 0;
        let targetX = 0;
        const maxShift = 26;
        const damping = 0.16;

        const applyTransform = (x: number) => {
            motionElement.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0)`;
        };

        const animate = () => {
            currentX += (targetX - currentX) * damping;
            applyTransform(currentX);

            if (Math.abs(targetX - currentX) > 0.1) {
                frameId = window.requestAnimationFrame(animate);
                return;
            }

            currentX = targetX;
            applyTransform(currentX);
            frameId = null;
        };

        const startAnimation = () => {
            if (frameId !== null) {
                return;
            }

            frameId = window.requestAnimationFrame(animate);
        };

        const handlePointerMove = (event: PointerEvent) => {
            const bounds = sectionElement.getBoundingClientRect();
            const normalizedX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));

            targetX = (normalizedX - 0.5) * maxShift;
            startAnimation();
        };

        const handlePointerLeave = () => {
            targetX = 0;
            startAnimation();
        };

        sectionElement.addEventListener('pointermove', handlePointerMove);
        sectionElement.addEventListener('pointerleave', handlePointerLeave);

        return () => {
            sectionElement.removeEventListener('pointermove', handlePointerMove);
            sectionElement.removeEventListener('pointerleave', handlePointerLeave);

            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, [sectionId]);

    return (
        <div
            className="absolute bottom-0 z-[60] pointer-events-none"
            style={{
                bottom: '-41px',
                left: 'clamp(0px, 0.9vw, 18px)',
                width: 'clamp(300px, 24vw, 520px)',
            }}
        >
            <div ref={motionRef} className="will-change-transform">
                <Image
                    src="/images/contact/alter-io-dos-doigt.webp"
                    alt="alter io dos doigt"
                    width={520}
                    height={827}
                    className="w-full h-auto object-contain object-bottom select-none"
                    draggable={false}
                    sizes="(min-width: 2000px) 520px, (min-width: 1024px) 24vw, 0px"
                    priority={false}
                />
            </div>
        </div>
    );
}
