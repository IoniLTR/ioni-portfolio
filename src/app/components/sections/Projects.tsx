// src/app/components/sections/Projects.tsx
"use client";

import React, { useState, useEffect, useRef, useCallback, memo, useMemo } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/components/i18n/LanguageProvider';

// --- CHEMINS SVG (PATHS) ---
const CARD_SHAPE_PATH = "M255.333 528C255.354 527.991 262.305 525.094 264.998 521.715C267.695 518.33 270.617 513.494 274.663 508.659C278.709 503.824 278.212 503.779 281.406 502.132C284.828 500.368 291.016 500.679 291.07 500.682H374.908C374.932 500.683 379.632 500.918 381.201 498.989C382.381 497.539 382.803 489.833 382.94 486.07L383 484V10.0001C383 4.47723 378.523 6.10352e-05 373 6.10352e-05H287.052C285.002 0.12146 282.385 0.470154 280.557 1.41217C277.362 3.05896 277.859 3.10468 273.813 7.93951C269.768 12.7745 266.846 17.6096 264.148 20.9942C261.462 24.3647 254.541 27.2563 254.483 27.2803H126.816C126.816 27.2803 119.849 24.3787 117.151 20.9942C114.454 17.6097 111.532 12.7745 107.486 7.93951C103.441 3.10461 103.937 3.05872 100.743 1.41217C98.9142 0.469421 96.2939 0.121216 94.2432 6.10352e-05H10C4.47715 6.10352e-05 1.61069e-07 4.47723 0 10.0001V484C0.000282017 484.016 0.226454 497.056 1.79883 498.989C3.36845 500.918 8.06822 500.683 8.0918 500.682H91.9297C91.9841 500.679 98.1721 500.368 101.594 502.132C104.788 503.779 104.291 503.824 108.337 508.659C112.383 513.494 115.305 518.33 118.002 521.715C120.695 525.094 127.646 527.991 127.667 528H255.333Z";

type ProjectTechnology = {
  name: string;
  icon: string;
};

type Project = {
  id: string;
  title: string;
  description: string;
  competencies: string;
  evidence: string;
  reflection: string;
  logo: string;
  creationDate: string;
  collaborators: string;
  technologies: ProjectTechnology[];
  siteUrl?: string;
  githubUrl?: string;
  video: string;
};

const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Site Piwnica & Molinie',
    description: 'Site vitrine WordPress réalisé à partir d\'une direction artistique fournie par des graphistes. L\'enjeu était de transformer ces maquettes en pages fidèles, responsives et administrables. J\'ai intégré les gabarits, ajusté les détails visuels, optimisé les médias et vérifié les écarts entre design et rendu. Le site publié respecte l\'identité visuelle et reste maintenable par la cliente.',
    competencies: 'Exprimer AC23.03, AC23.05 ; Développer AC24.05',
    evidence: 'Intégration WordPress fidèle aux maquettes, responsive et optimisée pour un site vitrine professionnel.',
    reflection: 'Maîtrisé : intégration responsive et fidélité graphique. À renforcer : mieux documenter les choix techniques pour faciliter les reprises futures.',
    logo: '/images/projects/logo/piwnica-molinie.webp',
    creationDate: '2025',
    collaborators: 'Ioni, équipe graphique',
    technologies: [
      { name: 'WordPress', icon: '/images/tech/wordpress.svg' },
      { name: 'JavaScript', icon: '/images/tech/javascript.svg' }
    ],
    siteUrl: 'https://www.piwnica-molinie.fr/',
    video: '/images/projects/videos/piwnica-molinie.mp4'
  },
  {
    id: '02',
    title: 'Systeme solaire 3D interactif',
    description: 'Projet individuel de cours axé sur l\'expérience 3D interactive. Je devais livrer un système solaire fluide et explorable en Three.js. J\'ai structuré la scène, animé l\'entrée, ajouté la mise en pause et les interactions au clic sur chaque planète. L\'expérience est fonctionnelle et immersive, même si la piste VR est restée hors périmètre.',
    competencies: 'Développer AC24.03, AC34.03 ; Exprimer AC23.06',
    evidence: 'Scène Three.js interactive avec animation d\'entrée, pause, clic planète et affichage d\'informations.',
    reflection: 'En cours de maîtrise : animation temps réel et interactions 3D. À renforcer : anticiper plus tôt l\'architecture VR et les contraintes de performance.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2025',
    collaborators: 'Ioni',
    technologies: [
      { name: 'ThreeJS', icon: '/images/tech/Three.js.svg' },
      { name: 'JavaScript', icon: '/images/tech/javascript.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/sae402-systeme-solaire-threejs', siteUrl: 'https://sae402-systeme-solaire-threejs.vercel.app',
    video: '/images/projects/videos/systeme-solaire-interactif.mp4'
  },
  {
    id: '03',
    title: 'Creation robot de jeux',
    description: 'Tournoi de robots Pikomino organisé en cours, avec une interface imposée par l\'enseignant. En binôme, nous devions créer un robot PHP capable de prendre des décisions autonomes. Nous avons analysé les règles, modélisé les risques, testé plusieurs stratégies et corrigé les comportements trop agressifs. Notre robot a remporté le tournoi de la promotion.',
    competencies: 'Concevoir AC22.01 ; Développer AC14.03 ; Entreprendre AC25.03',
    evidence: 'Robot PHP capable de prendre des décisions autonomes et de gagner le tournoi de la promotion.',
    reflection: 'Maîtrisé : conception d\'une logique métier avant codage. À renforcer : formaliser davantage les tests pour comparer les stratégies.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2025',
    collaborators: 'Ioni, Aurélien Poitout',
    technologies: [
      { name: 'PHP', icon: '/images/tech/Php.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/Pikomino-POO',
    video: '/images/projects/videos/creation-robot-pikomino.mp4'
  },
  {
    id: '04',
    title: 'Forum interactif',
    description: 'Forum React développé en équipe autour d\'une API imposée en cours. L\'objectif était de livrer une interface complète avec authentification, articles, commentaires et réponses. J\'ai contribué à l\'intégration front, aux appels API et à la gestion d\'état. Les fonctionnalités principales sont là, mais j\'ai sous-estimé le temps du design system — une erreur qui m\'a appris à intégrer la charte visuelle dès le premier sprint.',
    competencies: 'Développer AC24.01, AC24.04 ; Entreprendre AC25.04',
    evidence: 'Interface React connectée à une API avec authentification, articles, commentaires, réponses et suppression.',
    reflection: 'En cours de maîtrise : collaboration front et intégration API. À renforcer : intégrer le design system dès le début du sprint.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2025',
    collaborators: 'Ioni, équipe projet',
    technologies: [
      { name: 'React', icon: '/images/tech/React.svg' },
      { name: 'JavaScript', icon: '/images/tech/javascript.svg' },
      { name: 'Tailwind', icon: '/images/tech/tailwindcss.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/sae402-forum-react', siteUrl: 'https://sae402-forum-react.vercel.app/',
    video: '/images/projects/videos/forum-interactif.mp4'
  },
  {
    id: '05',
    title: 'Application web météo',
    description: 'Application météo Laravel connectée à OpenWeather et SQLite, développée en solo. L\'objectif était de récupérer, stocker et présenter des données météo utiles. J\'ai construit le back, structuré villes, favoris, prévisions et ajouté un export CSV. L\'app exploite correctement l\'API ; j\'ai réalisé trop tard que les états d\'interface devaient être pensés dès la conception.',
    competencies: 'Développer AC24.04, AC34.02 ; Comprendre AC21.04',
    evidence: 'Application Laravel exploitant une API externe, avec favoris, villes enregistrées, prévisions et export CSV.',
    reflection: 'Maîtrisé : récupération et structuration de données API. J\'ai réalisé trop tard que les états d\'interface (chargement, erreur, vide) devaient être prévus dès la conception — c\'est ce que j\'applique systématiquement depuis.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2025-2026',
    collaborators: 'Ioni',
    technologies: [
      { name: 'Laravel', icon: '/images/tech/laravel.svg' },
      { name: 'SQlite', icon: '/images/tech/sqlite.svg' },
      { name: 'API REST', icon: '/images/tech/rest-api.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/laravel-open-weather',
    video: '/images/projects/videos/app-web-meteo.mp4'
  },
  {
    id: '06',
    title: 'Site Web pronostic',
    description: 'Site de pronostics football développé en cours sur Drupal, un CMS que je ne connaissais pas. Il fallait gérer équipes, matchs, pronostics et résultats via des contenus structurés. J\'ai appris la logique de configuration et de modules, puis assemblé les fonctionnalités attendues. Le site est fonctionnel et m\'a rendu nettement plus autonome sur un CMS complexe.',
    competencies: 'Développer AC34.04, AC34.05 ; Entreprendre AC25.03',
    evidence: 'Site Drupal fonctionnel avec contenus structurés : équipes, matchs, pronostics et résultats.',
    reflection: 'En cours de maîtrise : adaptation à un CMS et configuration. À renforcer : aller plus loin sur la qualité éditoriale et les rôles utilisateurs.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2025',
    collaborators: 'Ioni',
    technologies: [
      { name: 'Drupal', icon: '/images/tech/drupal.svg' },
      { name: 'PHP', icon: '/images/tech/Php.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/Drupal-site-pronostic',
    video: '/images/projects/videos/site-pronostic.mp4'
  },
  {
    id: '07',
    title: 'Création API Pokedex',
    description: 'Projet full-stack Pokédex avec des données à collecter et une interface à connecter. Je devais créer une API Node.js/MongoDB consommée par Vue.js. J\'ai récupéré les données, structuré les collections, créé les routes et connecté le front. L\'API est fiable et robuste, même si certaines idées avancées ont été laissées de côté faute de temps.',
    competencies: 'Développer AC34.01, AC34.02 ; Concevoir AC22.01',
    evidence: 'API Node.js/MongoDB alimentée par des données structurées, puis consommée par une interface Vue.js.',
    reflection: 'Maîtrisé : structuration API et connexion front. À renforcer : cadrer plus tôt le périmètre fonctionnel pour éviter les idées inachevées.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2026',
    collaborators: 'Ioni',
    technologies: [
      { name: 'VueJS', icon: '/images/tech/vue.svg' },
      { name: 'NodeJS', icon: '/images/tech/nodejs.svg' },
      { name: 'MongoDB', icon: '/images/tech/MongoDB.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/api-pokedex',
    video: '/images/projects/videos/api-pokedex.mp4'
  },
  {
    id: '08',
    title: 'Site PHP collaboration',
    description: 'Mon premier site complet, réalisé en équipe avec une graphiste et un développeur back. Il s\'agissait de référencer des jardins collectifs avec comptes, jardins, plantes et réservations. J\'ai conçu les maquettes Figma, intégré le front et adapté l\'interface aux contraintes PHP/MySQL. Ce projet m\'a appris à coordonner des rôles différents et à trouver des compromis techniques.',
    competencies: 'Concevoir AC22.01, AC22.03 ; Développer AC14.03 ; Entreprendre AC15.02',
    evidence: 'Maquettes Figma, intégration front, connexion à une base MySQL et coordination avec les rôles graphisme/back.',
    reflection: 'En cours de maîtrise : conception collaborative et adaptation front/back. À renforcer : documenter davantage les décisions d\'interface.',
    logo: '/images/logos/ILTR-WHITE.webp',
    creationDate: '2024',
    collaborators: 'Ioni, Louis Descotes, équipe projet',
    technologies: [
      { name: 'PHP', icon: '/images/tech/Php.svg' },
      { name: 'MySQL', icon: '/images/tech/MySQL.svg' },
      { name: 'Git', icon: '/images/tech/git.svg' },
      { name: 'Adobe', icon: '/images/tech/adobe.svg' },
      { name: 'Figma', icon: '/images/tech/figma.svg' }
    ],
    githubUrl: 'https://github.com/IoniLTR/SAE202-Imp-ec',
    video: '/images/projects/videos/site-php-collab.mp4'
  },
  {
    id: '09',
    title: 'Site Inflasys SEO Premium',
    description: 'Site PHP dynamique réalisé en alternance pour une filiale au positionnement technologique et défense. Le défi était de bâtir une architecture SEO solide avant de recevoir les contenus définitifs. J\'ai préparé l\'architecture, les gabarits de pages et la logique de contenus indexables. Le socle SEO est opérationnel et indexé, malgré l\'attente des textes finaux.',
    competencies: 'Entreprendre AC35.03, AC35.04 ; Concevoir AC22.04 ; Développer AC34.05',
    evidence: 'Architecture PHP dynamique et stratégie SEO pensée pour créer un grand volume de pages utiles et indexables.',
    reflection: 'Maîtrisé : avancer avec des contraintes client réelles. À renforcer : mieux baliser les contenus provisoires pour fluidifier la validation.',
    logo: '/images/projects/logo/inflasys.svg',
    creationDate: '2026',
    collaborators: 'Ioni',
    technologies: [
      { name: 'PHP', icon: '/images/tech/Php.svg' },
      { name: 'CSS', icon: '/images/tech/css_old.svg' }
    ],
    siteUrl: 'https://inflasys.com/fr/', githubUrl: 'https://github.com/IoniLTR/Inflasys-SEO-website',
    video: '/images/projects/videos/inflasys.mp4'
  },
  {
    id: '10',
    title: 'Gestionnaire de congés',
    description: 'Application interne de gestion des congés développée en binôme pour un usage réel en entreprise. L\'enjeu était de livrer un outil fiable avec Next.js, TypeScript, Tailwind et MySQL. J\'ai conçu le Figma, développé le front, connecté les pages au back et participé aux optimisations BDD. Le prototype est prêt ; le déploiement sur VPS est la prochaine étape.',
    competencies: 'Développer AC34.01, AC34.02, AC34.05 ; Entreprendre AC35.01, AC35.02',
    evidence: 'Application full-stack Next.js/MySQL conçue pour un usage interne réel, avec design Figma, front, back et optimisation BDD.',
    reflection: 'Maîtrisé : passage du design au front applicatif. En cours : déploiement et industrialisation, à finaliser avec le VPS.',
    logo: '/images/projects/logo/ze-com-logo.webp',
    creationDate: '2025',
    collaborators: 'Ioni, Heinz Hartmaier',
    technologies: [
      { name: 'Next.js', icon: '/images/tech/nextjs.svg' },
      { name: 'TypeScript', icon: '/images/tech/typescript.svg' },
      { name: 'Mysql', icon: '/images/tech/MySQL.svg' },
      { name: 'Tailwind', icon: '/images/tech/tailwindcss.svg' }
    ],
    siteUrl: 'https://gestionnaire-de-conges-vercel.vercel.app/', githubUrl: 'https://github.com/IoniLTR/gestionnaire_de_conges',
    video: '/images/projects/videos/gestionnaire-conges.mp4'
  },
];

const PROJECT_TRANSLATIONS_EN: Record<string, { title: string; description: string; competencies: string; evidence: string; reflection: string }> = {
  '01': {
    title: 'Piwnica & Molinie Website',
    description:
      'A WordPress showcase website built from an art direction provided by graphic designers. The challenge was turning those mockups into faithful, responsive, editable pages. I integrated templates, refined visual details, optimized media, and checked the gaps between design and rendering. The published site respects the visual identity and remains maintainable by the client.',
    competencies: 'Express AC23.03, AC23.05; Develop AC24.05',
    evidence: 'Faithful WordPress integration from mockups, responsive and optimized for a professional showcase website.',
    reflection: 'Mastered: responsive integration and visual accuracy. To improve: document technical choices more clearly for future maintenance.',
  },
  '02': {
    title: 'Interactive 3D Solar System',
    description:
      'An individual course project focused on interactive 3D. I had to deliver a smooth, explorable solar system in Three.js. I structured the scene, animated the intro, added pause behavior, and implemented click interactions on each planet. The experience is functional and immersive, even though the VR direction stayed out of scope.',
    competencies: 'Develop AC24.03, AC34.03; Express AC23.06',
    evidence: 'Interactive Three.js scene with intro animation, pause, planet click, and information display.',
    reflection: 'In progress: real-time animation and 3D interactions. To improve: plan VR architecture and performance constraints earlier.',
  },
  '03': {
    title: 'Game Bot Creation',
    description:
      'A class Pickomino bot tournament with a teacher-provided interface. Working in pairs, we had to build a PHP bot capable of making autonomous decisions. We analyzed the rules, modeled risk, tested several strategies, and tuned down the overly aggressive choices. Our bot won the class tournament.',
    competencies: 'Design AC22.01; Develop AC14.03; Undertake AC25.03',
    evidence: 'PHP bot able to make autonomous decisions and win the class tournament.',
    reflection: 'Mastered: designing business logic before coding. To improve: formalize tests better to compare strategies.',
  },
  '04': {
    title: 'Interactive Forum',
    description:
      'A team React forum built around a required API. We had to deliver a full interface with authentication, articles, comments, and replies. I worked on frontend integration, API calls, state management, and team fixes. The core features work, but I underestimated the time the design system needed — a mistake that taught me to integrate the visual layer from sprint one.',
    competencies: 'Develop AC24.01, AC24.04; Undertake AC25.04',
    evidence: 'React interface connected to an API with authentication, articles, comments, replies, and deletion.',
    reflection: 'In progress: frontend collaboration and API integration. To improve: include the design system from the start of the sprint.',
  },
  '05': {
    title: 'Weather Web App',
    description:
      'A solo Laravel weather app connected to OpenWeather and SQLite. The goal was to retrieve, store, and display useful weather data. I built the backend, structured cities, favorites, forecasts, and added CSV export. The app handles the API correctly; I realized too late that interface states needed to be designed upfront.',
    competencies: 'Develop AC24.04, AC34.02; Understand AC21.04',
    evidence: 'Laravel app using an external API, with favorites, saved cities, forecasts, and CSV export.',
    reflection: 'Mastered: retrieving and structuring API data. To improve: prioritize interface states and user feedback earlier.',
  },
  '06': {
    title: 'Prediction Website',
    description:
      'A football prediction website built in Drupal during class — a CMS I had never used before. The task was to manage teams, matches, predictions, and results through structured content types. I learned Drupal\'s configuration and module logic, then assembled the required features. The site works and made me significantly more autonomous on a complex CMS.',
    competencies: 'Develop AC34.04, AC34.05; Undertake AC25.03',
    evidence: 'Functional Drupal website with structured content: teams, matches, predictions, and results.',
    reflection: 'In progress: adapting to a CMS and configuration logic. To improve: go further on editorial quality and user roles.',
  },
  '07': {
    title: 'Pokedex API Creation',
    description:
      'A full-stack Pokédex project with data to collect and a frontend to connect. I had to design a Node.js/MongoDB API consumed by Vue.js. I gathered the data, structured the collections, created routes, and wired up the frontend. The API is solid and reliable, though some advanced features had to be cut for scope.',
    competencies: 'Develop AC34.01, AC34.02; Design AC22.01',
    evidence: 'Node.js/MongoDB API fed by structured data, then consumed by a Vue.js interface.',
    reflection: 'Mastered: API structuring and frontend connection. To improve: define the functional scope earlier to avoid unfinished ideas.',
  },
  '08': {
    title: 'Collaborative PHP Website',
    description:
      'My first complete website, built in a team with a graphic designer and a backend developer. We had to list shared gardens with accounts, gardens, plants, and bookings. I designed the Figma mockups, integrated the frontend, and adapted the interface to PHP/MySQL constraints. The project pushed me to coordinate across roles and find real technical compromises.',
    competencies: 'Design AC22.01, AC22.03; Develop AC14.03; Undertake AC15.02',
    evidence: 'Figma mockups, frontend integration, MySQL connection, and coordination with design/backend roles.',
    reflection: 'In progress: collaborative design and frontend/backend adaptation. To improve: document interface decisions more consistently.',
  },
  '09': {
    title: 'Inflasys Premium SEO Website',
    description:
      'A dynamic PHP website built during my apprenticeship for a subsidiary with a technical and defense-oriented positioning. The challenge was building a solid SEO architecture before receiving all the final copy. I prepared the page structure, templates, and indexable content logic. The SEO foundation is live and indexed, even as final texts are still being validated.',
    competencies: 'Undertake AC35.03, AC35.04; Design AC22.04; Develop AC34.05',
    evidence: 'Dynamic PHP architecture and SEO strategy designed to create many useful and indexable pages.',
    reflection: 'Mastered: moving forward with real client constraints. To improve: label temporary content better to make validation smoother.',
  },
  '10': {
    title: 'Leave Management System',
    description:
      'An internal leave management app developed in pairs for real company use. We had to deliver a reliable tool with Next.js, TypeScript, Tailwind, and MySQL. I designed the Figma interface, built the frontend, connected pages to the backend, and helped optimize the database. The prototype is production-ready; VPS deployment is the final step.',
    competencies: 'Develop AC34.01, AC34.02, AC34.05; Undertake AC35.01, AC35.02',
    evidence: 'Full-stack Next.js/MySQL app designed for real internal use, with Figma design, frontend, backend, and database optimization.',
    reflection: 'Mastered: moving from design to application frontend. In progress: deployment and industrialization, to finalize with the VPS.',
  },
};

const PROJECTS_TEXT = {
  fr: {
    sectionAria: 'Projets',
    navAria: 'Navigation des projets',
    seoTitle: 'Nos Projets',
    seoVisitSite: 'Voir le site',
    seoSourceCode: 'Code source',
    navProjectAria: (title: string) => `Voir le projet ${title}`,
    openProjectAria: (title: string) => `Visiter le lien pour ${title}`,
    projectInfo: 'Analyse :',
    competencies: 'Compétences BUT :',
    evidence: 'Preuve concrète :',
    reflection: 'Auto-évaluation :',
    sourceCode: 'Code source',
    viewSite: 'Voir le site',
    logoAlt: (title: string) => `Logo de ${title}`,
    sourceCodeAria: (title: string) => `Code source de ${title}`,
    viewSiteAria: (title: string) => `Voir le site de ${title}`,
  },
  en: {
    sectionAria: 'Projects',
    navAria: 'Project navigation',
    seoTitle: 'My Projects',
    seoVisitSite: 'Visit website',
    seoSourceCode: 'Source code',
    navProjectAria: (title: string) => `View project ${title}`,
    openProjectAria: (title: string) => `Open link for ${title}`,
    projectInfo: 'Analysis:',
    competencies: 'MMI Skills:',
    evidence: 'Concrete proof:',
    reflection: 'Self-assessment:',
    sourceCode: 'Source code',
    viewSite: 'Visit website',
    logoAlt: (title: string) => `Logo of ${title}`,
    sourceCodeAria: (title: string) => `Source code of ${title}`,
    viewSiteAria: (title: string) => `Visit ${title} website`,
  },
} as const;

const localizeProject = (project: Project, isEn: boolean): Project => {
  if (!isEn) return project;

  const enProject = PROJECT_TRANSLATIONS_EN[project.id];
  if (!enProject) return project;

  return {
    ...project,
    title: enProject.title,
    description: enProject.description,
    competencies: enProject.competencies,
    evidence: enProject.evidence,
    reflection: enProject.reflection,
  };
};

const toProjectPreviewImage = (videoPath: string) =>
  videoPath.replace('/images/projects/videos/', '/images/projects/images/').replace(/\.mp4$/i, '.webp');

// --- COMPOSANTS SVG MEMOIZÉS ---
const GlassCardShape = memo(({ rotX, rotY, side }: { rotX: number, rotY: number, side: string }) => {
  const x1 = 50 + (rotY / 12) * 50;
  const y1 = 50 + (-rotX / 12) * 50;
  const x2 = 50 - (rotY / 12) * 50;
  const y2 = 50 - (-rotX / 12) * 50;

  return (
    <div className="absolute inset-0 z-0" style={{ filter: "var(--glass-filter-shadow)" }}>
      <div
        className="w-full h-full"
        style={{ clipPath: "url(#cardClip)", backgroundColor: "var(--glass-bg-desktop)", backdropFilter: "var(--glass-blur)", WebkitBackdropFilter: "var(--glass-blur)" }}
      />
      <svg width="383" height="528" viewBox="0 0 383 528" fill="none" className="absolute inset-0 pointer-events-none">
        <defs>
          <linearGradient id={`dynamic-glass-${side}`} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}>
            <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.8" />
            <stop offset="50%" stopColor="rgb(var(--c2))" stopOpacity="0" />
            <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d={CARD_SHAPE_PATH} stroke={`url(#dynamic-glass-${side})`} strokeWidth="2" />
      </svg>
    </div>
  );
});
GlassCardShape.displayName = 'GlassCardShape';

const MobileGlassPanel = memo(() => (
  <div className="absolute inset-0 z-0" style={{ filter: "var(--glass-filter-shadow)" }}>
    <div
      className="absolute inset-0 rounded-[40px]"
      style={{ backgroundColor: "var(--glass-bg-mobile)", backdropFilter: "var(--glass-blur)", WebkitBackdropFilter: "var(--glass-blur)" }}
    />
    <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
      <rect width="100%" height="100%" rx="40" fill="none" stroke="url(#glass-edge-diagonal)" strokeWidth="2" />
    </svg>
  </div>
));
MobileGlassPanel.displayName = 'MobileGlassPanel';

const DesktopGlassPanel = memo(() => (
  <div className="absolute inset-0 z-0" style={{ filter: "var(--glass-filter-shadow)" }}>
    <div
      className="absolute inset-0 rounded-[40px]"
      style={{ backgroundColor: "var(--glass-bg-desktop)", backdropFilter: "var(--glass-blur)", WebkitBackdropFilter: "var(--glass-blur)" }}
    />
    <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
      <rect width="100%" height="100%" rx="40" fill="none" stroke="url(#glass-edge-diagonal)" strokeWidth="2" />
    </svg>
  </div>
));
DesktopGlassPanel.displayName = 'DesktopGlassPanel';

const ProjectDisplay = () => {
  const [rouletteValue, setRouletteValue] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [mouseRotation, setMouseRotation] = useState({ x: 0, y: 0 });
  const [cardSpin, setCardSpin] = useState(0);
  const [mobileMode, setMobileMode] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1440);

  const containerRef = useRef<HTMLDivElement>(null);
  const targetStepRef = useRef(0);
  const currentStepRef = useRef(0);
  const displayIndexRef = useRef(0);
  const { isEn } = useLanguage();
  const t = isEn ? PROJECTS_TEXT.en : PROJECTS_TEXT.fr;
  const localizedProjects = useMemo(() => PROJECTS.map((project) => localizeProject(project, isEn)), [isEn]);
  const projectCount = localizedProjects.length;

  const displayProject = localizedProjects[displayIndex] || localizedProjects[0];
  const stickyViewportStyle = useMemo(
    () => ({
      top: "var(--header-safe-height)",
      height: "var(--app-available-height)",
    }),
    [],
  );

  const getTruncatedDescription = useCallback((text: string, maxWords: number) => {
    const words = text.split(' ');
    return words.length <= maxWords ? text : `${words.slice(0, maxWords).join(' ')}...`;
  }, []);

  const getHeaderSafeHeightPx = useCallback(() => {
    const rawHeaderHeight = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue("--header-safe-height")
      .trim();
    const parsedHeight = Number.parseFloat(rawHeaderHeight);
    return Number.isFinite(parsedHeight) && parsedHeight > 0 ? parsedHeight : 130;
  }, []);

  const truncatedDescription = getTruncatedDescription(displayProject.description, 40);

  // Compute animation values based on scroll progress within the current card
  let offset = rouletteValue - displayIndex;
  // Handle wraparound edge cases (though we don't wrap in this linear scroll logic, just for safety)
  if (offset > projectCount / 2) offset -= projectCount;
  if (offset < -projectCount / 2) offset += projectCount;

  const slideProgress = Math.min(1, Math.abs(offset) * 2);
  const infoOpacity = 1 - slideProgress;

  // Animation en arc de cercle
  const arcRadius = 400; // Rayon de l'arc (en pixels)
  const arcT = slideProgress * (Math.PI / 2);
  const infoTranslateX = arcRadius * Math.sin(arcT);
  const infoTranslateY = -Math.sign(offset) * arcRadius * (1 - Math.cos(arcT));

  useEffect(() => {
    const handleResize = () => {
      setMobileMode(window.innerWidth < 1024);
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const headerSafeHeight = getHeaderSafeHeightPx();
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight + headerSafeHeight;
      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, (headerSafeHeight - rect.top) / scrollableDistance));
      targetStepRef.current = progress * (projectCount - 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [getHeaderSafeHeightPx, projectCount]);

  useEffect(() => {
    let animationFrameId: number;
    const tick = () => {
      const target = targetStepRef.current;
      const current = currentStepRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.001) {
        currentStepRef.current += diff * 0.1;
        const newStep = currentStepRef.current;

        setRouletteValue(newStep);
        setCardSpin(newStep * 360);

        const newIndex = Math.round(newStep);
        if (newIndex !== displayIndexRef.current) {
          displayIndexRef.current = newIndex;
          setDisplayIndex(newIndex);
        }
      }
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e: MouseEvent) => {
      if (mobileMode || ticking) return;
      window.requestAnimationFrame(() => {
        const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        setMouseRotation({ x: -y * 12, y: x * 12 });
        ticking = false;
      });
      ticking = true;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mobileMode]);

  const jumpToIndex = useCallback((targetIndex: number) => {
    if (!containerRef.current) return;
    const headerSafeHeight = getHeaderSafeHeightPx();
    const rect = containerRef.current.getBoundingClientRect();
    const scrollableDistance = rect.height - window.innerHeight + headerSafeHeight;
    const targetProgress = targetIndex / (projectCount - 1);
    const absoluteContainerTop = window.scrollY + rect.top - headerSafeHeight;
    const targetScrollY = absoluteContainerTop + targetProgress * scrollableDistance;

    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  }, [getHeaderSafeHeightPx, projectCount]);

  const seoBlock = useMemo(() => (
    <div className="sr-only">
      <h2>{t.seoTitle}</h2>
      {localizedProjects.map((project) => (
        <article key={`seo-${project.id}`}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>{t.competencies} {project.competencies}</p>
          <p>{t.evidence} {project.evidence}</p>
          <p>{t.reflection} {project.reflection}</p>
          {project.siteUrl && (
            <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">
              {t.seoVisitSite} {project.title}
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              {t.seoSourceCode} {project.title}
            </a>
          )}
        </article>
      ))}
    </div>
  ), [localizedProjects, t]);

  return (
    <section
      id='projets'
      ref={containerRef}
      style={{ height: `${projectCount * 80}vh` }}
      aria-label={t.sectionAria}
      className="relative w-full"
    >
      <div
        className="sticky flex flex-col lg:flex-row w-full items-center justify-center overflow-hidden font-sans text-[rgb(var(--c2))] z-10"
        style={stickyViewportStyle}
      >
        {seoBlock}

        {/* DÉFINITIONS SVG */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <linearGradient id="glass-edge-diagonal" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(var(--c2))" stopOpacity="0.9" />
              <stop offset="50%" stopColor="rgb(var(--c2))" stopOpacity="0" />
              <stop offset="100%" stopColor="rgb(var(--c2))" stopOpacity="0.2" />
            </linearGradient>
            <clipPath id="videoClip" clipPathUnits="objectBoundingBox">
              <path d="M0.972,0 C0.988,0,1,0.012,1,0.026 V0.974 C1,0.988,0.988,1,0.972,1 H0.028 C0.013,1,0,0.988,0,0.974 V0.026 C0,0.012,0.013,0,0.028,0 H0.182 C0.189,0,0.197,0.001,0.203,0.004 C0.214,0.009,0.212,0.009,0.226,0.023 C0.239,0.037,0.249,0.051,0.258,0.061 C0.264,0.068,0.278,0.074,0.285,0.077 C0.288,0.079,0.292,0.079,0.295,0.079 H0.707 C0.711,0.079,0.714,0.079,0.718,0.077 C0.725,0.074,0.738,0.068,0.744,0.061 C0.753,0.051,0.763,0.037,0.777,0.023 C0.79,0.009,0.789,0.009,0.799,0.004 C0.805,0.001,0.814,0,0.821,0 H0.972 Z" />
            </clipPath>
            <clipPath id="cardClip"><path d={CARD_SHAPE_PATH} /></clipPath>
          </defs>
        </svg>

        <div className="relative flex w-full max-w-[1440px] items-center justify-between px-5 lg:px-4 xl:px-20 flex-col lg:flex-row h-full gap-5">

          {/* NAVIGATION ARC DE CERCLE */}
          <nav aria-label={t.navAria} className={`relative flex items-center justify-center z-1 ${mobileMode ? 'w-full h-[120px] mt-8 order-3' : 'h-[600px] w-[clamp(260px,28vw,400px)] order-1'}`}>
            {mobileMode ? (
              <div className="absolute top-[-30px] flex justify-center w-full z-10 pointer-events-none" aria-hidden="true">
                <svg width="24" height="14" viewBox="0 0 24 14" fill="none"><path d="M2 12L12 2L22 12" stroke="rgb(var(--c2))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            ) : (
              <div className="absolute right-[clamp(5px,3vw,70px)] z-20 opacity-100 pointer-events-none" aria-hidden="true">
                <svg width="20" height="36" viewBox="0 0 18 32" fill="none"><path d="M2 2L16 16L2 30" stroke="rgb(var(--c2))" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            )}

            {localizedProjects.map((project, index) => {
              const len = projectCount;
              let diff = index - rouletteValue;
              if (diff > len / 2) diff -= len;
              else if (diff < -len / 2) diff += len;

              const visibleRange = mobileMode ? 1.9 : 1.45;
              const isVisible = Math.abs(diff) <= visibleRange;
              const radius = mobileMode ? 250 : Math.min(350, windowWidth * 0.25);
              const angleDeg = diff * (mobileMode ? 35 : 25);
              const angleRad = (angleDeg * Math.PI) / 180;
              const x = mobileMode ? radius * Math.sin(angleRad) : radius * Math.cos(angleRad) - radius;
              const y = mobileMode ? radius - radius * Math.cos(angleRad) : radius * Math.sin(angleRad);
              const isCurrent = Math.abs(diff) < 0.35;

              return (
                <button
                  key={project.id}
                  onClick={() => jumpToIndex(index)}
                  aria-label={t.navProjectAria(project.title)}
                  aria-current={isCurrent ? 'true' : 'false'}
                  className={`absolute flex transition-all duration-200 ease-out cursor-pointer outline-none ${mobileMode ? 'flex-col items-center pt-2' : 'items-center pr-10'}`}
                  style={{
                    transform: `translate(${x}px, ${y}px) rotate(${angleDeg}deg) scale(${1 - Math.min(Math.abs(diff), 2) * 0.15})`,
                    opacity: isVisible ? Math.max(0, 1 - (Math.abs(diff) * 0.45)) : 0,
                    zIndex: Math.round(10 - Math.abs(diff) * 2),
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                >
                  {mobileMode ? (
                    <>
                      <div className={`h-[80px] w-[50px] rounded-xl shadow-xl transition-all duration-200 mb-2 relative overflow-hidden bg-[rgb(var(--c2))]/10 ${isCurrent ? 'opacity-100' : 'opacity-40'}`}>
                        {isVisible && (
                          <Image
                            src={toProjectPreviewImage(project.video)}
                            alt=""
                            fill
                            sizes="50px"
                            aria-hidden="true"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className={`text-sm font-[1000] ${isCurrent ? 'opacity-100' : 'opacity-30'}`}>{project.id}.</div>
                    </>
                  ) : (
                    <>
                      <div className={`w-10 text-l font-[1000] ${isCurrent ? 'opacity-100' : 'opacity-30'}`}>{project.id}.</div>
                      <div className={`h-24 w-44 rounded-[1.8rem] shadow-xl transition-all duration-200 relative overflow-hidden bg-[rgb(var(--c2))]/10 ${isCurrent ? 'opacity-100' : 'opacity-40'}`}>
                        {isVisible && (
                          <Image
                            src={toProjectPreviewImage(project.video)}
                            alt=""
                            fill
                            sizes="176px"
                            aria-hidden="true"
                            className="object-cover"
                          />
                        )}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </nav>

          {/* CARTE CENTRALE CLIQUABLE */}
          <div className="hidden lg:flex relative flex-col items-center justify-center order-2 w-[383px] shrink-0" style={{ perspective: "2000px" }}>
            <a
              href={displayProject.siteUrl || displayProject.githubUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.openProjectAria(displayProject.title)}
              style={{
                transform: `scale(${Math.min(1, (windowWidth * 0.3) / 383)}) rotateX(${mouseRotation.x}deg) rotateY(${mouseRotation.y + cardSpin}deg)`,
                transformStyle: "preserve-3d",
                transition: 'transform 80ms linear'
              }}
              className="projects-hero-card relative block w-[383px] h-[528px] cursor-pointer origin-center"
            >
              <div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}>
                <GlassCardShape rotX={mouseRotation.x} rotY={mouseRotation.y} side="front" />
                <div className="relative z-10 flex flex-col items-center h-full p-4 pt-[6%]">
                  <div className="projects-center-media relative w-[355px] h-[386px] overflow-hidden bg-[rgb(var(--c1))]/50" style={{ clipPath: "url(#videoClip)" }}>
                    <video key={displayProject.id} autoPlay loop muted playsInline preload="none" poster={toProjectPreviewImage(displayProject.video)} className="absolute inset-0 h-full w-full object-cover">
                      <source src={displayProject.video} type="video/mp4" />
                    </video>
                    <div aria-hidden="true" className="projects-center-dim absolute inset-0 z-10 bg-[rgb(var(--c1))]/45" />
                  </div>
                  <p className="mt-4 px-6 text-[10px] font-bold leading-relaxed text-[rgb(var(--c2))]/50 text-center line-clamp-2" style={{ fontFamily: 'var(--font-alt)' }}>
                    {truncatedDescription}
                  </p>
                  <div className="mt-2 text-2xl font-[1000] uppercase leading-none text-[rgb(var(--c2))] text-center">{displayProject.title}</div>
                </div>
              </div>

              <div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', transformStyle: 'preserve-3d' }}>
                <GlassCardShape rotX={mouseRotation.x} rotY={-mouseRotation.y} side="back" />
              </div>
            </a>
          </div>

          {/* PANNEAU D'INFORMATIONS RESPONSIVE */}
          <div className="flex lg:hidden w-[90%] max-w-[400px] order-2 relative z-20 mx-auto" style={{ perspective: "2000px" }}>
            <div
              className="relative w-full h-full"
              style={{
                transform: `rotateY(${cardSpin}deg)`,
                transformStyle: "preserve-3d",
                transition: 'transform 80ms linear'
              }}
            >
              {/* Face Avant */}
              <article
                className="flex w-full h-full flex-col p-4 shadow-md bg-transparent rounded-[32px] md:rounded-[40px] overflow-hidden"
                style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
              >
                <MobileGlassPanel />
                <div className="relative z-10 flex flex-col h-full gap-1 opacity-100">
                  <div className="flex items-start">
                    <Image
                      src={displayProject.logo}
                      width={100}
                      height={32}
                      alt={t.logoAlt(displayProject.title)}
                      className={`${displayProject.id === '10' ? 'h-5' : 'h-8'} w-auto object-contain brightness-0 invert`}
                    />
                  </div>

                  <div className="text-xl md:text-2xl font-[1000] uppercase leading-none text-[rgb(var(--c4))] text-center my-1" style={{ fontFamily: 'var(--font-main)' }}>
                    {displayProject.title}
                  </div>

                  <div>
                    <div className="text-sm font-[1000] uppercase mb-1" style={{ fontFamily: 'var(--font-main)' }}>{t.projectInfo}</div>
                    <p className="text-[11px] leading-snug font-medium text-[rgb(var(--c2))]/90 text-justify">
                      {displayProject.description}
                    </p>
                  </div>

                  <hr className="border-[rgb(var(--c2))]/30 my-1" aria-hidden="true" />

                  <div className="space-y-1">
                    <div>
                      <div className="text-[12px] font-[1000] uppercase" style={{ fontFamily: 'var(--font-main)' }}>{t.competencies}</div>
                      <p className="text-[10px] leading-snug font-medium text-[rgb(var(--c2))]/85">{displayProject.competencies}</p>
                    </div>
                    <div>
                      <div className="text-[12px] font-[1000] uppercase" style={{ fontFamily: 'var(--font-main)' }}>{t.evidence}</div>
                      <p className="text-[10px] leading-snug font-medium text-[rgb(var(--c2))]/85">{displayProject.evidence}</p>
                    </div>
                    <div>
                      <div className="text-[12px] font-[1000] uppercase" style={{ fontFamily: 'var(--font-main)' }}>{t.reflection}</div>
                      <p className="text-[10px] leading-snug font-medium text-[rgb(var(--c2))]/85">{displayProject.reflection}</p>
                    </div>
                  </div>

                  <hr className="border-[rgb(var(--c2))]/30 my-1" aria-hidden="true" />

                  <div className="flex gap-2 my-1">
                    {displayProject.githubUrl && (
                      <a href={displayProject.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={t.sourceCodeAria(displayProject.title)} className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[rgb(var(--c2))]/20 bg-[rgb(var(--c2))]/5 backdrop-blur-md py-2 text-[12px] font-medium text-[rgb(var(--c2))] transition-all duration-300 ease-out active:scale-95 hover:bg-[rgb(var(--c2))]/10">
                        <Image src="/images/projects/github.svg" width={14} height={14} alt="" aria-hidden="true" className="h-[14px] w-[14px] object-contain brightness-0 invert opacity-80" />
                        {t.sourceCode}
                      </a>
                    )}
                    {displayProject.siteUrl && (
                      <a href={displayProject.siteUrl} target="_blank" rel="noopener noreferrer" aria-label={t.viewSiteAria(displayProject.title)} className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[rgb(var(--c2))] py-2 text-[12px] font-semibold text-[rgb(var(--c1))] transition-all duration-300 ease-out active:scale-95 hover:opacity-90 shadow-sm">
                        <Image src="/images/projects/file-code.svg" width={14} height={14} alt="" aria-hidden="true" className="h-[14px] w-[14px] object-contain brightness-0" />
                        {t.viewSite}
                      </a>
                    )}
                  </div>

                </div>
              </article>

              {/* Face Arrière */}
              <article
                className="absolute inset-0 w-full h-full p-4 shadow-md bg-transparent rounded-[32px] md:rounded-[40px] overflow-hidden"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', transformStyle: 'preserve-3d' }}
              >
                <MobileGlassPanel />
              </article>
            </div>
          </div>

          <article
            className="hidden lg:flex w-[28vw] max-w-[420px] min-w-[280px] min-h-[550px] h-fit flex-col p-[clamp(1rem,2vw,2rem)] shadow-sm order-3 relative transition-none"
            style={{
              opacity: infoOpacity,
              transform: `translate(${infoTranslateX}px, ${infoTranslateY}px)`,
              pointerEvents: slideProgress > 0.5 ? 'none' : 'auto'
            }}
          >
            <DesktopGlassPanel />
            <div className="relative z-10 flex flex-col h-full gap-[clamp(0.35rem,0.9vw,0.85rem)]">
              <div className="flex items-start justify-between">
                <div className="text-[clamp(1.2rem,1.5vw,1.7rem)] font-[1000] uppercase leading-[0.85] text-[rgb(var(--c4))] pr-2">
                  {displayProject.title.split(' ').slice(0, 2).join(' ')}<br />
                  {displayProject.title.split(' ').slice(2).join(' ')}
                </div>
                <Image
                  src={displayProject.logo}
                  width={140}
                  height={56}
                  alt={t.logoAlt(displayProject.title)}
                  className={`${displayProject.id === '10' ? 'w-[clamp(58px,5.4vw,92px)]' : 'w-[clamp(80px,8vw,140px)]'} h-auto object-contain brightness-0 invert`}
                />
              </div>

              <div>
                <div className="text-[clamp(0.9rem,1.1vw,1rem)] font-[1000] uppercase mb-1" style={{ fontFamily: 'var(--font-main)' }}>{t.projectInfo}</div>
                <p className="text-[clamp(11px,0.9vw,14px)] leading-snug font-medium text-[rgb(var(--c2))]/90 text-justify" style={{ fontFamily: 'var(--font-alt)' }}>
                  {displayProject.description}
                </p>
              </div>
              <hr className="border-[rgb(var(--c2))]/30 my-1" aria-hidden="true" />
              <div className="space-y-[clamp(0.35rem,0.7vw,0.65rem)]">
                <div>
                  <div className="text-[clamp(0.75rem,0.9vw,0.9rem)] font-[1000] uppercase mb-1" style={{ fontFamily: 'var(--font-main)' }}>{t.competencies}</div>
                  <p className="text-[clamp(10px,0.78vw,12px)] leading-snug font-medium text-[rgb(var(--c2))]/85" style={{ fontFamily: 'var(--font-alt)' }}>{displayProject.competencies}</p>
                </div>
                <div>
                  <div className="text-[clamp(0.75rem,0.9vw,0.9rem)] font-[1000] uppercase mb-1" style={{ fontFamily: 'var(--font-main)' }}>{t.evidence}</div>
                  <p className="text-[clamp(10px,0.78vw,12px)] leading-snug font-medium text-[rgb(var(--c2))]/85" style={{ fontFamily: 'var(--font-alt)' }}>{displayProject.evidence}</p>
                </div>
                <div>
                  <div className="text-[clamp(0.75rem,0.9vw,0.9rem)] font-[1000] uppercase mb-1" style={{ fontFamily: 'var(--font-main)' }}>{t.reflection}</div>
                  <p className="text-[clamp(10px,0.78vw,12px)] leading-snug font-medium text-[rgb(var(--c2))]/85" style={{ fontFamily: 'var(--font-alt)' }}>{displayProject.reflection}</p>
                </div>
              </div>
              <hr className="border-[rgb(var(--c2))]/30 mt-auto mb-[clamp(0.5rem,1.5vw,1.5rem)]" aria-hidden="true" />

              <div className="flex gap-[clamp(0.5rem,1vw,1rem)] mt-auto">
                {displayProject.githubUrl && (
                  <a href={displayProject.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={t.sourceCodeAria(displayProject.title)} className="flex-1 flex items-center justify-center gap-[clamp(4px,0.5vw,10px)] rounded-full border border-[rgb(var(--c2))]/20 bg-[rgb(var(--c2))]/5 backdrop-blur-md py-[clamp(0.5rem,1vw,0.75rem)] text-[clamp(11px,1vw,14px)] font-medium text-[rgb(var(--c2))] transition-all duration-300 ease-out active:scale-95 hover:bg-[rgb(var(--c2))]/10">
                    <Image src="/images/projects/github.svg" width={18} height={18} alt="" aria-hidden="true" className="w-[clamp(14px,1.2vw,18px)] h-auto object-contain brightness-0 invert opacity-80" />
                    {t.sourceCode}
                  </a>
                )}
                {displayProject.siteUrl && (
                  <a href={displayProject.siteUrl} target="_blank" rel="noopener noreferrer" aria-label={t.viewSiteAria(displayProject.title)} className="flex-1 flex items-center justify-center gap-[clamp(4px,0.5vw,10px)] rounded-full bg-[rgb(var(--c2))] py-[clamp(0.5rem,1vw,0.75rem)] text-[clamp(11px,1vw,14px)] font-semibold text-[rgb(var(--c1))] transition-all duration-300 ease-out active:scale-95 hover:scale-[1.02] shadow-md hover:shadow-lg">
                    <Image src="/images/projects/file-code.svg" width={18} height={18} alt="" aria-hidden="true" className="w-[clamp(14px,1.2vw,18px)] h-auto object-contain brightness-0" />
                    {t.viewSite}
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProjectDisplay;
