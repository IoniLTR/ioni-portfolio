"use client";

import dynamic from "next/dynamic";

// Ces composants utilisent des APIs browser exclusives (canvas, requestAnimationFrame, window).
// Ils doivent être chargés côté client uniquement pour éviter les erreurs d'hydratation.
export const HomeClient = dynamic(() => import("./sections/Home"), { ssr: false });
export const ProjetsClient = dynamic(() => import("./sections/Projects"), { ssr: false });
export const ParcoursClient = dynamic(() => import("./sections/Parcours"), { ssr: false });
export const FooterClient = dynamic(() => import("./sections/Footer"), { ssr: false });
