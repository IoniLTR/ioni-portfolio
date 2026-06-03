"use client";

import { useLanguage } from "@/app/components/i18n/LanguageProvider";

type MasteryStatus = "mastered" | "inProgress" | "strengthen";

type CompetenceRow = {
  ac: string;
  skillFr: string;
  skillEn: string;
  projectsFr: string;
  projectsEn: string;
  status: MasteryStatus;
  improvementFr: string;
  improvementEn: string;
};

const STATUS_TEXT = {
  fr: {
    mastered: "Maîtrisé",
    inProgress: "En cours de maîtrise",
    strengthen: "À renforcer",
  },
  en: {
    mastered: "Mastered",
    inProgress: "In progress",
    strengthen: "To strengthen",
  },
} as const;

const MATRIX_TEXT = {
  fr: {
    sectionAria: "Tableau récapitulatif des apprentissages critiques",
    eyebrow: "Synthèse d'évaluation",
    title: "AC -> missions et projets",
    intro:
      "Cette grille rend le portfolio plus lisible pour l'évaluation : chaque apprentissage critique est relié à une ou plusieurs preuves, avec mon niveau de maîtrise et une piste d'amélioration.",
    columns: {
      ac: "AC",
      skill: "Compétence démontrée",
      projects: "Missions / projets preuves",
      status: "Auto-évaluation",
      improvement: "Piste d'amélioration",
    },
  },
  en: {
    sectionAria: "Critical learning outcomes summary table",
    eyebrow: "Assessment summary",
    title: "CLO -> missions and projects",
    intro:
      "This grid makes the portfolio easier to assess: each critical learning outcome is linked to evidence, my mastery level, and one improvement path.",
    columns: {
      ac: "CLO",
      skill: "Demonstrated skill",
      projects: "Evidence projects",
      status: "Self-assessment",
      improvement: "Improvement path",
    },
  },
} as const;

const COMPETENCE_ROWS: CompetenceRow[] = [
  {
    ac: "AC14.03",
    skillFr: "Développer une logique applicative en PHP.",
    skillEn: "Develop application logic in PHP.",
    projectsFr: "Robot Pikomino ; Site PHP collaboration",
    projectsEn: "Pickomino bot; Collaborative PHP website",
    status: "mastered",
    improvementFr: "Ajouter plus de tests automatisés sur les règles métier.",
    improvementEn: "Add more automated tests on business rules.",
  },
  {
    ac: "AC15.02",
    skillFr: "Collaborer dans un projet avec rôles complémentaires.",
    skillEn: "Collaborate in a project with complementary roles.",
    projectsFr: "Site PHP collaboration",
    projectsEn: "Collaborative PHP website",
    status: "inProgress",
    improvementFr: "Mieux formaliser les décisions prises entre design et back.",
    improvementEn: "Formalize decisions between design and backend more clearly.",
  },
  {
    ac: "AC21.04",
    skillFr: "Comprendre des données et contraintes d'API.",
    skillEn: "Understand API data and constraints.",
    projectsFr: "Application web météo",
    projectsEn: "Weather web app",
    status: "mastered",
    improvementFr: "Prévoir plus tôt les états vides, erreurs et chargements.",
    improvementEn: "Plan empty, error, and loading states earlier.",
  },
  {
    ac: "AC22.01",
    skillFr: "Concevoir une solution avant de produire.",
    skillEn: "Design a solution before production.",
    projectsFr: "Robot Pikomino ; API Pokédex ; Site PHP collaboration",
    projectsEn: "Pickomino bot; Pokedex API; Collaborative PHP website",
    status: "mastered",
    improvementFr: "Conserver davantage de traces de cadrage et de choix.",
    improvementEn: "Keep more framing and decision records.",
  },
  {
    ac: "AC22.03",
    skillFr: "Adapter une interface à des contraintes projet.",
    skillEn: "Adapt an interface to project constraints.",
    projectsFr: "Site PHP collaboration",
    projectsEn: "Collaborative PHP website",
    status: "inProgress",
    improvementFr: "Documenter les compromis entre maquette et faisabilité.",
    improvementEn: "Document tradeoffs between mockup and feasibility.",
  },
  {
    ac: "AC22.04",
    skillFr: "Structurer une stratégie de contenu et de référencement.",
    skillEn: "Structure a content and SEO strategy.",
    projectsFr: "Site Inflasys SEO Premium",
    projectsEn: "Inflasys Premium SEO website",
    status: "mastered",
    improvementFr: "Mieux distinguer contenu provisoire et contenu validé.",
    improvementEn: "Separate draft content from validated content more clearly.",
  },
  {
    ac: "AC23.03",
    skillFr: "Respecter une direction artistique et une identité visuelle.",
    skillEn: "Respect art direction and visual identity.",
    projectsFr: "Site Piwnica & Molinie",
    projectsEn: "Piwnica & Molinie website",
    status: "mastered",
    improvementFr: "Créer une checklist de contrôle pixel perfect.",
    improvementEn: "Create a pixel-perfect review checklist.",
  },
  {
    ac: "AC23.05",
    skillFr: "Produire une interface cohérente et lisible.",
    skillEn: "Produce a coherent and readable interface.",
    projectsFr: "Site Piwnica & Molinie",
    projectsEn: "Piwnica & Molinie website",
    status: "mastered",
    improvementFr: "Mesurer davantage les écarts responsive sur petits écrans.",
    improvementEn: "Measure responsive gaps more on small screens.",
  },
  {
    ac: "AC23.06",
    skillFr: "Exprimer une expérience interactive.",
    skillEn: "Express an interactive experience.",
    projectsFr: "Système solaire 3D interactif",
    projectsEn: "Interactive 3D solar system",
    status: "inProgress",
    improvementFr: "Anticiper plus tôt l'accessibilité et la VR.",
    improvementEn: "Plan accessibility and VR earlier.",
  },
  {
    ac: "AC24.01",
    skillFr: "Développer une interface web dynamique.",
    skillEn: "Develop a dynamic web interface.",
    projectsFr: "Forum interactif",
    projectsEn: "Interactive forum",
    status: "inProgress",
    improvementFr: "Stabiliser les composants communs dès le début.",
    improvementEn: "Stabilize shared components from the start.",
  },
  {
    ac: "AC24.03",
    skillFr: "Créer une expérience interactive avec animation.",
    skillEn: "Create an animated interactive experience.",
    projectsFr: "Système solaire 3D interactif",
    projectsEn: "Interactive 3D solar system",
    status: "inProgress",
    improvementFr: "Optimiser le rendu temps réel de façon plus systématique.",
    improvementEn: "Optimize real-time rendering more systematically.",
  },
  {
    ac: "AC24.04",
    skillFr: "Connecter une interface à des données/API.",
    skillEn: "Connect an interface to data/API.",
    projectsFr: "Forum interactif ; Application web météo",
    projectsEn: "Interactive forum; Weather web app",
    status: "mastered",
    improvementFr: "Renforcer la gestion des erreurs et retours utilisateur.",
    improvementEn: "Improve error handling and user feedback.",
  },
  {
    ac: "AC24.05",
    skillFr: "Intégrer un site administrable et responsive.",
    skillEn: "Build an editable and responsive website.",
    projectsFr: "Site Piwnica & Molinie",
    projectsEn: "Piwnica & Molinie website",
    status: "mastered",
    improvementFr: "Ajouter plus de documentation pour l'administration.",
    improvementEn: "Add more documentation for administration.",
  },
  {
    ac: "AC25.03",
    skillFr: "Avancer en autonomie face à une contrainte technique.",
    skillEn: "Move forward independently with technical constraints.",
    projectsFr: "Robot Pikomino ; Site Web pronostic",
    projectsEn: "Pickomino bot; Prediction website",
    status: "mastered",
    improvementFr: "Comparer plus objectivement les solutions testées.",
    improvementEn: "Compare tested solutions more objectively.",
  },
  {
    ac: "AC25.04",
    skillFr: "Organiser une production en équipe.",
    skillEn: "Organize team production.",
    projectsFr: "Forum interactif",
    projectsEn: "Interactive forum",
    status: "inProgress",
    improvementFr: "Planifier le design plus tôt dans le déroulé projet.",
    improvementEn: "Schedule design work earlier in the project.",
  },
  {
    ac: "AC34.01",
    skillFr: "Développer une application web structurée.",
    skillEn: "Develop a structured web application.",
    projectsFr: "API Pokédex ; Gestionnaire de congés",
    projectsEn: "Pokedex API; Leave management system",
    status: "mastered",
    improvementFr: "Renforcer les tests d'intégration sur les parcours clés.",
    improvementEn: "Strengthen integration tests on key flows.",
  },
  {
    ac: "AC34.02",
    skillFr: "Modéliser et exploiter des données.",
    skillEn: "Model and use data.",
    projectsFr: "Application web météo ; API Pokédex ; Gestionnaire de congés",
    projectsEn: "Weather web app; Pokedex API; Leave management system",
    status: "mastered",
    improvementFr: "Documenter davantage les modèles de données.",
    improvementEn: "Document data models more thoroughly.",
  },
  {
    ac: "AC34.03",
    skillFr: "Produire une interaction avancée en temps réel.",
    skillEn: "Produce advanced real-time interaction.",
    projectsFr: "Système solaire 3D interactif",
    projectsEn: "Interactive 3D solar system",
    status: "inProgress",
    improvementFr: "Approfondir les contraintes GPU, VR et accessibilité.",
    improvementEn: "Go deeper on GPU, VR, and accessibility constraints.",
  },
  {
    ac: "AC34.04",
    skillFr: "Adapter sa méthode à un CMS complexe.",
    skillEn: "Adapt method to a complex CMS.",
    projectsFr: "Site Web pronostic",
    projectsEn: "Prediction website",
    status: "inProgress",
    improvementFr: "Explorer plus finement les rôles et permissions Drupal.",
    improvementEn: "Explore Drupal roles and permissions more deeply.",
  },
  {
    ac: "AC34.05",
    skillFr: "Préparer un projet pour un usage réel.",
    skillEn: "Prepare a project for real use.",
    projectsFr: "Site Web pronostic ; Inflasys ; Gestionnaire de congés",
    projectsEn: "Prediction website; Inflasys; Leave management system",
    status: "inProgress",
    improvementFr: "Finaliser déploiement, monitoring et documentation.",
    improvementEn: "Finalize deployment, monitoring, and documentation.",
  },
  {
    ac: "AC35.01",
    skillFr: "Conduire un projet applicatif professionnalisant.",
    skillEn: "Drive a professional application project.",
    projectsFr: "Gestionnaire de congés",
    projectsEn: "Leave management system",
    status: "inProgress",
    improvementFr: "Passer du prototype au déploiement sur VPS.",
    improvementEn: "Move from prototype to VPS deployment.",
  },
  {
    ac: "AC35.02",
    skillFr: "Coordonner design, front, back et base de données.",
    skillEn: "Coordinate design, frontend, backend, and database.",
    projectsFr: "Gestionnaire de congés",
    projectsEn: "Leave management system",
    status: "mastered",
    improvementFr: "Mieux documenter les échanges techniques en binôme.",
    improvementEn: "Document technical pair-work decisions better.",
  },
  {
    ac: "AC35.03",
    skillFr: "Développer une solution liée à une stratégie SEO.",
    skillEn: "Develop a solution linked to an SEO strategy.",
    projectsFr: "Site Inflasys SEO Premium",
    projectsEn: "Inflasys Premium SEO website",
    status: "mastered",
    improvementFr: "Ajouter un suivi plus fin des performances SEO.",
    improvementEn: "Add more detailed SEO performance tracking.",
  },
  {
    ac: "AC35.04",
    skillFr: "Piloter un projet avec contraintes client réelles.",
    skillEn: "Drive a project with real client constraints.",
    projectsFr: "Site Inflasys SEO Premium",
    projectsEn: "Inflasys Premium SEO website",
    status: "mastered",
    improvementFr: "Structurer davantage les cycles de validation contenu.",
    improvementEn: "Structure content validation cycles more clearly.",
  },
];

const getStatusClassName = (status: MasteryStatus) => {
  if (status === "mastered") {
    return "border-[rgba(163,230,53,0.38)] bg-[rgba(163,230,53,0.14)] text-[rgb(var(--c2))]";
  }

  if (status === "inProgress") {
    return "border-[rgba(245,158,11,0.42)] bg-[rgba(245,158,11,0.13)] text-[rgb(var(--c2))]";
  }

  return "border-[rgba(255,69,58,0.38)] bg-[rgba(255,69,58,0.12)] text-[rgb(var(--c2))]";
};

export default function CompetenceMatrix() {
  const { isEn } = useLanguage();
  const text = isEn ? MATRIX_TEXT.en : MATRIX_TEXT.fr;
  const statusText = isEn ? STATUS_TEXT.en : STATUS_TEXT.fr;

  return (
    <section
      id="competences"
      aria-label={text.sectionAria}
      className="relative z-20 flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="w-full max-w-[1500px]">
        <header className="mx-auto mb-8 flex max-w-[980px] flex-col items-center text-center lg:mb-12">
          <p className="mb-3 text-[13px] font-black uppercase tracking-[0.24em] text-[rgb(var(--c4))] sm:text-[15px]">
            {text.eyebrow}
          </p>
          <h2
            className="text-[clamp(42px,8vw,110px)] font-black uppercase leading-[0.86] text-[rgb(var(--c4))]"
            style={{ fontFamily: "var(--font-main)" }}
          >
            {text.title}
          </h2>
          <p
            className="mt-5 max-w-[820px] text-[14px] font-medium leading-relaxed text-[rgb(var(--c2))]/78 sm:text-[16px] lg:text-[18px]"
            style={{ fontFamily: "var(--font-alt)" }}
          >
            {text.intro}
          </p>
        </header>

        <div className="hidden overflow-hidden rounded-[32px] lg:block">
          <div className="glass-panel-up glass-reflect-border-alt overflow-hidden rounded-[32px]">
            <div className="max-h-[72vh] overflow-auto">
              <table className="w-full border-collapse text-left">
                <thead className="sticky top-0 z-10 bg-[rgb(var(--c1))]/80 backdrop-blur-xl">
                  <tr className="border-b border-[rgb(var(--c2))]/14">
                    <th className="w-[110px] px-5 py-4 text-[13px] font-black uppercase tracking-[0.16em] text-[rgb(var(--c4))]">{text.columns.ac}</th>
                    <th className="px-5 py-4 text-[13px] font-black uppercase tracking-[0.16em] text-[rgb(var(--c4))]">{text.columns.skill}</th>
                    <th className="px-5 py-4 text-[13px] font-black uppercase tracking-[0.16em] text-[rgb(var(--c4))]">{text.columns.projects}</th>
                    <th className="w-[210px] px-5 py-4 text-[13px] font-black uppercase tracking-[0.16em] text-[rgb(var(--c4))]">{text.columns.status}</th>
                    <th className="px-5 py-4 text-[13px] font-black uppercase tracking-[0.16em] text-[rgb(var(--c4))]">{text.columns.improvement}</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPETENCE_ROWS.map((row) => (
                    <tr key={row.ac} className="border-b border-[rgb(var(--c2))]/10 transition-colors duration-200 hover:bg-[rgb(var(--c2))]/[0.04]">
                      <td className="px-5 py-4 align-top text-[15px] font-black text-[rgb(var(--c2))]">{row.ac}</td>
                      <td className="px-5 py-4 align-top text-[14px] font-medium leading-snug text-[rgb(var(--c2))]/86" style={{ fontFamily: "var(--font-alt)" }}>
                        {isEn ? row.skillEn : row.skillFr}
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] font-semibold leading-snug text-[rgb(var(--c2))]" style={{ fontFamily: "var(--font-alt)" }}>
                        {isEn ? row.projectsEn : row.projectsFr}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <span className={`inline-flex rounded-full border px-3 py-1.5 text-[12px] font-black uppercase tracking-[0.08em] ${getStatusClassName(row.status)}`}>
                          {statusText[row.status]}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] font-medium leading-snug text-[rgb(var(--c2))]/78" style={{ fontFamily: "var(--font-alt)" }}>
                        {isEn ? row.improvementEn : row.improvementFr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:hidden">
          {COMPETENCE_ROWS.map((row) => (
            <article key={row.ac} className="glass-panel-up glass-reflect-border-alt rounded-[24px] p-4">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-[22px] font-black leading-none text-[rgb(var(--c4))]">{row.ac}</h3>
                <span className={`inline-flex shrink-0 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.06em] ${getStatusClassName(row.status)}`}>
                  {statusText[row.status]}
                </span>
              </div>
              <dl className="space-y-3" style={{ fontFamily: "var(--font-alt)" }}>
                <div>
                  <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-[rgb(var(--c4))]">{text.columns.skill}</dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-[rgb(var(--c2))]/86">{isEn ? row.skillEn : row.skillFr}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-[rgb(var(--c4))]">{text.columns.projects}</dt>
                  <dd className="mt-1 text-[13px] font-semibold leading-snug text-[rgb(var(--c2))]">{isEn ? row.projectsEn : row.projectsFr}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-[rgb(var(--c4))]">{text.columns.improvement}</dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-[rgb(var(--c2))]/78">{isEn ? row.improvementEn : row.improvementFr}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
