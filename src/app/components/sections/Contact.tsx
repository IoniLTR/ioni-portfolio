"use client";

import type { SVGProps, ReactElement } from 'react';

import ContactCharacterParallax from './ContactCharacterParallax';
import { useLanguage } from '@/app/components/i18n/LanguageProvider';

export type ContactStatus = 'success' | 'error';

type ContactProps = {
    status?: ContactStatus;
};

type SocialLink = {
    id: 'phone' | 'email' | 'linkedin' | 'github';
    href: string;
    ariaLabel: string;
    hoverLabel: string;
    external?: boolean;
    desktopIconClassName: string;
    mobileIconClassName: string;
    Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
};

const SOCIAL_HOLE_PATH =
    'M4.86184 69.5401C3.45409 69.6765 1.83953 69.6692 0 69.5401H4.86184C10.7242 68.9721 13 65.9117 13 58.7746C13 49.2746 18.5 21.7751 31.5 10.7746C50.9998 -5.72594 78.5761 -1.28668 91.5 10.7746C106.5 24.7734 110.333 54.0402 112.5 62.2745C114.048 68.1561 118.401 69.3424 121.674 69.5401H124.833C124.119 69.5401 122.983 69.6192 121.674 69.5401H4.86184Z';

const CONTACT_TEXT = {
    fr: {
        title: "Contactez-moi",
        honeypotLabel: "Ne pas remplir ce champ",
        lastName: "Nom :",
        lastNamePlaceholder: "Nom",
        firstName: "Prenom :",
        firstNamePlaceholder: "Prenom",
        email: "Mail :",
        company: "Societe :",
        companyPlaceholder: "Nom de la societe",
        message: "Message :",
        messagePlaceholder: "Expliquez votre besoin...",
        submit: "Envoyer",
        statusMessages: {
            success: "Message envoye avec succes. Merci pour votre prise de contact.",
            error: "Impossible d'envoyer le message pour le moment. Merci de reessayer dans quelques minutes.",
        } as Record<ContactStatus, string>,
    },
    en: {
        title: "Contact Me",
        honeypotLabel: "Do not fill this field",
        lastName: "Last Name:",
        lastNamePlaceholder: "Last name",
        firstName: "First Name:",
        firstNamePlaceholder: "First name",
        email: "Email:",
        company: "Company:",
        companyPlaceholder: "Company name",
        message: "Message:",
        messagePlaceholder: "Describe your need...",
        submit: "Send",
        statusMessages: {
            success: "Message sent successfully. Thank you for contacting me.",
            error: "Unable to send the message right now. Please try again in a few minutes.",
        } as Record<ContactStatus, string>,
    },
} as const;

const PhoneIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 38 39" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M14.0324 36.8831C12.2941 38.0353 10.222 38.5378 8.165 38.3059C6.10797 38.0741 4.19156 37.122 2.73831 35.61L1.46802 34.3341C0.911311 33.7496 0.599609 32.9647 0.599609 32.1474C0.599609 31.33 0.911311 30.5451 1.46802 29.9606L6.85859 24.4839C7.42352 23.9142 8.18379 23.5951 8.97573 23.5951C9.76768 23.5951 10.5279 23.9142 11.0929 24.4839C11.6625 25.056 12.4279 25.3765 13.2249 25.3765C14.022 25.3765 14.7874 25.056 15.357 24.4839L23.8256 15.7924C24.1081 15.5066 24.3325 15.1659 24.4857 14.7902C24.6388 14.4146 24.7177 14.0114 24.7177 13.6042C24.7177 13.197 24.6388 12.7939 24.4857 12.4182C24.3325 12.0426 24.1081 11.7019 23.8256 11.4161C23.2706 10.8363 22.9596 10.056 22.9596 9.24321C22.9596 8.43043 23.2706 7.65015 23.8256 7.07035L29.1945 1.56021C29.764 0.988849 30.5288 0.668945 31.3252 0.668945C32.1216 0.668945 32.8864 0.988849 33.4559 1.56021L34.699 2.86392C36.1716 4.35518 37.099 6.32126 37.3254 8.43168C37.5518 10.5421 37.0633 12.6682 35.9422 14.4525C30.0978 23.2935 22.6612 30.9069 14.0324 36.8831Z" />
    </svg>
);

const EmailIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 52 52" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M47.6673 16.2002V36.7077C47.6674 38.3657 47.0339 39.961 45.8965 41.1673C44.7591 42.3735 43.2038 43.0996 41.5486 43.1969L41.1673 43.2077H10.834C9.17603 43.2078 7.5807 42.5743 6.37442 41.4369C5.16814 40.2995 4.44208 38.7441 4.34482 37.089L4.33398 36.7077V16.2002L24.7981 29.8437L25.0495 29.9867C25.3457 30.1314 25.671 30.2066 26.0006 30.2066C26.3303 30.2066 26.6556 30.1314 26.9518 29.9867L27.2031 29.8437L47.6673 16.2002Z" />
        <path d="M41.167 8.6665C43.507 8.6665 45.5588 9.9015 46.7029 11.7583L26.0004 25.56L5.29785 11.7583C5.8411 10.876 6.58748 10.1364 7.47472 9.60117C8.36196 9.06596 9.36432 8.75069 10.3982 8.68167L10.8337 8.6665H41.167Z" />
    </svg>
);

const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 38 39" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M34.7712 0.390419H3.2293C2.87479 0.385219 2.52265 0.452006 2.19316 0.586556C1.86383 0.721269 1.56347 0.921144 1.30919 1.17481C1.05506 1.42863 0.852079 1.73121 0.711954 2.06547C0.571671 2.39973 0.497096 2.75918 0.492188 3.12302V35.8772C0.497096 36.241 0.571671 36.6005 0.711954 36.9347C0.852238 37.269 1.05506 37.5716 1.30919 37.8254C1.56347 38.0792 1.86383 38.2791 2.19316 38.4136C2.52265 38.5483 2.87479 38.615 3.2293 38.6098H34.7712C35.1257 38.615 35.4778 38.5483 35.8072 38.4136C36.1368 38.2791 36.437 38.0792 36.6913 37.8254C36.9454 37.5716 37.1484 37.2688 37.2885 36.9347C37.4288 36.6005 37.5034 36.241 37.5083 35.8772V3.12302C37.5034 2.75918 37.4288 2.39989 37.2885 2.06547C37.1484 1.73121 36.9454 1.42863 36.6913 1.17481C36.437 0.921144 36.1368 0.721106 35.8072 0.586556C35.4778 0.452006 35.1257 0.385219 34.7712 0.390419ZM11.7199 32.38H6.13392V15.1813H11.7199V32.38ZM8.92692 12.7734C8.15663 12.7734 7.41785 12.4595 6.87302 11.9003C6.32835 11.3413 6.0223 10.5831 6.0223 9.79234C6.0223 9.00178 6.32835 8.24339 6.87302 7.68439C7.41785 7.12523 8.15663 6.81128 8.92692 6.81128C9.33605 6.76367 9.75025 6.80527 10.1426 6.93332C10.535 7.06137 10.8964 7.27311 11.2034 7.55456C11.5106 7.83601 11.7562 8.18083 11.9245 8.56644C12.0926 8.95206 12.1797 9.36984 12.1797 9.79234C12.1797 10.2148 12.0926 10.6326 11.9245 11.0182C11.7562 11.4039 11.5106 11.7487 11.2034 12.0301C10.8964 12.3116 10.535 12.5233 10.1426 12.6514C9.75025 12.7796 9.33605 12.821 8.92692 12.7734ZM31.8664 32.38H26.2806V23.15C26.2806 20.8378 25.4799 19.3282 23.4504 19.3282C22.8223 19.3329 22.2106 19.535 21.6979 19.9075C21.1852 20.2799 20.7961 20.8046 20.5829 21.4111C20.4371 21.8602 20.3739 22.3333 20.3967 22.806V32.361H14.8107V15.1622H20.3967V17.5891C20.904 16.6854 21.6422 15.9409 22.5312 15.4358C23.4206 14.9308 24.4271 14.6842 25.4427 14.7226C29.1667 14.7226 31.8664 17.1877 31.8664 22.4812V32.38Z" />
    </svg>
);

const GitHubIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 39 39" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M19.4995 0.861816C14.9618 0.861979 10.5722 2.4769 7.11631 5.41734C3.66026 8.35778 1.36332 12.4321 0.636458 16.9113C-0.0904042 21.3903 0.800259 25.9819 3.14903 29.8645C5.49765 33.7468 9.1513 36.6669 13.4561 38.1021C14.4116 38.2693 14.7699 37.696 14.7699 37.1944C14.7699 36.7405 14.746 35.2356 14.746 33.6351C9.94462 34.519 8.70247 32.4648 8.32027 31.3899C7.89615 30.3445 7.22388 29.4181 6.3615 28.6906C5.69265 28.3323 4.73715 27.4484 6.33761 27.4246C6.94877 27.4909 7.53475 27.7036 8.0463 28.0445C8.55768 28.3854 8.97953 28.8448 9.27577 29.3833C9.53707 29.8528 9.88856 30.2662 10.3099 30.5996C10.7313 30.9331 11.2144 31.1803 11.7315 31.3265C12.2485 31.4729 12.7893 31.516 13.323 31.4531C13.8566 31.3902 14.3727 31.2227 14.8414 30.9599C14.9241 29.9883 15.3572 29.0799 16.0598 28.4039C11.8078 27.9262 7.36477 26.278 7.36477 18.9684C7.33796 17.0692 8.03866 15.2317 9.32355 13.8327C8.73936 12.1821 8.80761 10.3705 9.51465 8.76858C9.51465 8.76858 11.1149 8.26694 14.7699 10.7274C17.8967 9.8674 21.1977 9.8674 24.3247 10.7274C27.9795 8.24305 29.58 8.76858 29.58 8.76858C30.287 10.3705 30.3554 12.1821 29.7711 13.8327C31.0595 15.2293 31.7612 17.0686 31.7299 18.9684C31.7299 26.3018 27.2629 27.9262 23.0109 28.4039C23.4669 28.8661 23.8181 29.4212 24.0407 30.0311C24.2633 30.6412 24.352 31.2921 24.3008 31.9393C24.3008 34.4954 24.277 36.5494 24.277 37.1944C24.277 37.696 24.6353 38.2932 25.5908 38.1021C29.8879 36.6554 33.531 33.7284 35.8697 29.844C38.2086 25.9595 39.0906 21.3701 38.3587 16.8954C37.6268 12.4208 35.3286 8.35177 31.874 5.4149C28.4196 2.47788 24.0337 0.864254 19.4995 0.861816Z" />
    </svg>
);

const socialLinks: SocialLink[] = [
    {
        id: 'phone',
        href: 'tel:+33787757970',
        ariaLabel: 'Telephone',
        hoverLabel: '+33 7 87 75 79 70',
        Icon: PhoneIcon,
        desktopIconClassName: 'h-[39px] w-[38px]',
        mobileIconClassName: 'h-[27px] w-[26px]',
    },
    {
        id: 'email',
        href: 'mailto:ioni.letell@gmail.com',
        ariaLabel: 'Email',
        hoverLabel: 'ioni.letell@gmail.com',
        Icon: EmailIcon,
        desktopIconClassName: 'h-[52px] w-[52px]',
        mobileIconClassName: 'h-[30px] w-[30px]',
    },
    {
        id: 'linkedin',
        href: 'https://www.linkedin.com/in/ioni-letellier/',
        ariaLabel: 'LinkedIn',
        hoverLabel: 'ioni-letellier',
        external: true,
        Icon: LinkedInIcon,
        desktopIconClassName: 'h-[39px] w-[38px]',
        mobileIconClassName: 'h-[27px] w-[26px]',
    },
    {
        id: 'github',
        href: 'https://github.com/IoniLTR',
        ariaLabel: 'GitHub',
        hoverLabel: 'IoniLTR',
        external: true,
        Icon: GitHubIcon,
        desktopIconClassName: 'h-[39px] w-[39px]',
        mobileIconClassName: 'h-[27px] w-[27px]',
    },
];

const getExternalLinkProps = (external?: boolean) =>
    external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

function DesktopSocialLink({ link }: { link: SocialLink }) {
    const Icon = link.Icon;

    return (
        <div className="group relative flex h-[68px] w-[68px] items-center justify-center">
            <svg
                width="125"
                height="70"
                viewBox="0 0 125 70"
                fill="rgb(var(--c1))"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-[400ms] pointer-events-none mix-blend-[destination-out] group-hover:opacity-100"
                style={{ bottom: 'calc(-1 * clamp(0.75rem, 1.2vw, 1.25rem) - 1px)', zIndex: -1 }}
            >
                <path d={SOCIAL_HOLE_PATH} />
            </svg>

            <div
                className="absolute left-0 top-0 h-full w-full scale-50 opacity-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] pointer-events-none group-hover:translate-y-8 group-hover:scale-100 group-hover:opacity-100"
                style={{ zIndex: 0 }}
            >
                <span className="block h-full w-full rounded-full border-none glass-panel-down glass-reflect-border-alt" />
            </div>

            <a
                href={link.href}
                aria-label={link.ariaLabel}
                {...getExternalLinkProps(link.external)}
                className="relative z-10 flex h-[52px] w-[52px] items-center justify-center text-[rgb(var(--c2))] transition-transform duration-[400ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:text-[rgb(var(--c2))] group-hover:translate-y-8"
            >
                <Icon className={link.desktopIconClassName} />
            </a>

            <p
                className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-medium text-[rgb(var(--c2))] opacity-0 transition-all duration-300 delay-100 pointer-events-none group-hover:translate-y-8 group-hover:opacity-100"
                style={{ top: 'calc(100% + 1.25rem)', fontFamily: 'var(--font-alt)', fontSize: 'clamp(12px, 1vw, 16px)' }}
            >
                {link.hoverLabel}
            </p>
        </div>
    );
}

function MobileSocialLink({ link }: { link: SocialLink }) {
    const Icon = link.Icon;

    return (
        <a
            href={link.href}
            aria-label={link.ariaLabel}
            {...getExternalLinkProps(link.external)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--c2))] hover:text-[rgb(var(--c2))]"
        >
            <Icon className={link.mobileIconClassName} />
        </a>
    );
}

export default function Contact({ status }: ContactProps) {
    const { isEn } = useLanguage();
    const text = isEn ? CONTACT_TEXT.en : CONTACT_TEXT.fr;

    return (
        <section
            className="relative z-20 grid grid-cols-1 lg:grid-cols-[clamp(320px,33vw,680px)_minmax(0,1fr)] min-h-screen lg:h-screen content-center lg:content-stretch justify-items-center lg:justify-items-stretch items-center lg:items-stretch overflow-hidden lg:overflow-visible px-5 md:px-8 lg:px-[clamp(45px,4.63vw,92px)] py-6 md:py-8 lg:pt-[clamp(75px,7.61vw,150px)] lg:pb-0 gap-5 lg:gap-[clamp(32px,3.31vw,65px)]"
        >
            <aside className="hidden lg:flex flex-col items-start gap-4 relative self-stretch w-full min-w-0">
                <div
                    className="contact-social-strip relative flex items-center justify-around rounded-lg overflow-visible text-[rgb(var(--c2))] glass-panel-down glass-reflect-border"
                    style={{
                        width: '100%',
                        maxWidth: '680px',
                        paddingLeft: 'clamp(0.5rem, 1.3vw, 2.8rem)',
                        paddingRight: 'clamp(0.5rem, 1.3vw, 2.8rem)',
                        paddingTop: 'clamp(0.6rem, 0.95vw, 1.15rem)',
                        paddingBottom: 'clamp(0.6rem, 0.95vw, 1.15rem)',
                        zIndex: 20,
                    }}
                >
                    {socialLinks.map((link) => (
                        <DesktopSocialLink key={link.id} link={link} />
                    ))}
                </div>

                <ContactCharacterParallax sectionId="contact" />
            </aside>

            <svg width="0" height="0" className="absolute pointer-events-none">
                <defs>
                    <filter id="gooey-mask">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
                            result="gooey"
                        />
                        <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
                    </filter>
                </defs>
            </svg>

            <aside className="flex flex-col w-full min-w-0 max-w-[1080px] self-center lg:self-auto justify-self-center lg:justify-self-end">
                <div
                    className="contact-form-shell glass-panel-up glass-form-shell glass-reflect-border-alt rounded-[32px] flex flex-col text-[rgb(var(--c2))]"
                    style={{
                        padding: 'clamp(1.05rem, 1.9vw, 2rem)',
                        gap: 'clamp(0.85rem, 1.35vw, 1.5rem)',
                    }}
                >
                    <h2
                        className="text-center font-black uppercase tracking-widest text-[rgb(var(--c4))]"
                        style={{ fontFamily: 'var(--font-main)', fontSize: 'clamp(34px, 3.5vw, 76px)' }}
                    >
                        {text.title}
                    </h2>

                    <div className="lg:hidden flex flex-col items-center gap-2">
                        <div className="glass-panel-down glass-reflect-border-alt w-full rounded-[22px] px-3 py-2.5 flex items-center justify-between">
                            {socialLinks.map((link) => (
                                <MobileSocialLink key={`mobile-${link.id}`} link={link} />
                            ))}
                        </div>
                    </div>

                    <form className="flex flex-col gap-4" method="post" action="/api/contact">
                        <div className="sr-only" aria-hidden="true">
                            <label htmlFor="contact_hp">{text.honeypotLabel}</label>
                            <input id="contact_hp" name="contact_hp" type="text" autoComplete="new-password" tabIndex={-1} />
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col gap-1">
                                <label
                                    htmlFor="nom"
                                    className="font-semibold text-[rgb(var(--c2))]/90"
                                    style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(13px, 1.05vw, 21px)' }}
                                >
                                    {text.lastName}
                                </label>
                                <input
                                    id="nom"
                                    name="nom"
                                    type="text"
                                    className="glass-form-field px-3 py-3"
                                    placeholder={text.lastNamePlaceholder}
                                    autoComplete="family-name"
                                    required
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label
                                    htmlFor="prenom"
                                    className="font-semibold text-[rgb(var(--c2))]/90"
                                    style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(13px, 1.05vw, 21px)' }}
                                >
                                    {text.firstName}
                                </label>
                                <input
                                    id="prenom"
                                    name="prenom"
                                    type="text"
                                    className="glass-form-field px-3 py-3"
                                    placeholder={text.firstNamePlaceholder}
                                    autoComplete="given-name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex flex-col gap-1">
                                <label
                                    htmlFor="mail"
                                    className="font-semibold text-[rgb(var(--c2))]/90"
                                    style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(13px, 1.05vw, 21px)' }}
                                >
                                    {text.email}
                                </label>
                                <input
                                    id="mail"
                                    name="mail"
                                    type="email"
                                    className="glass-form-field px-3 py-3"
                                    placeholder="contact@email.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label
                                    htmlFor="societe"
                                    className="font-semibold text-[rgb(var(--c2))]/90"
                                    style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(13px, 1.05vw, 21px)' }}
                                >
                                    {text.company}
                                </label>
                                <input
                                    id="societe"
                                    name="societe"
                                    type="text"
                                    className="glass-form-field px-3 py-3"
                                    placeholder={text.companyPlaceholder}
                                    autoComplete="organization"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label
                                htmlFor="message"
                                className="font-semibold text-[rgb(var(--c2))]/90"
                                style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(13px, 1.05vw, 21px)' }}
                            >
                                {text.message}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                className="glass-form-field px-3 py-3 resize-none"
                                placeholder={text.messagePlaceholder}
                                required
                                minLength={10}
                            />
                        </div>

                        <button
                            type="submit"
                            className="glass-form-submit w-full font-black uppercase tracking-widest py-4 rounded-lg"
                            style={{ fontFamily: 'var(--font-main)', fontSize: 'clamp(20px, 2.05vw, 40px)' }}
                        >
                            <span className="button-text-violet-gradient">{text.submit}</span>
                        </button>

                        {status && (
                            <p
                                role="status"
                                className={`text-center font-semibold ${status === 'success' ? 'text-chart-4' : 'text-destructive'}`}
                                style={{ fontFamily: 'var(--font-alt)', fontSize: 'clamp(12px, 1vw, 18px)' }}
                            >
                                {text.statusMessages[status]}
                            </p>
                        )}
                    </form>
                </div>
            </aside>
        </section>
    );
}
