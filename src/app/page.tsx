import dynamic from "next/dynamic";
import { headers } from "next/headers";
import Header from "@/app/components/sections/Header";
import ProgressiveSection from "./components/sections/ProgressiveSection";
import PageLoader from "./components/loader/PageLoader";
import type { ContactStatus } from "./components/sections/Contact";
import { LanguageProvider, type Locale } from "./components/i18n/LanguageProvider";
import LocalizedText from "./components/i18n/LocalizedText";
import ThemeToggle from "./components/theme/ThemeToggle";

const Home = dynamic(() => import("./components/sections/Home"));
const Biographie = dynamic(() => import("./components/sections/Biographie"));
const Tech = dynamic(() => import("./components/sections/Tech"));
const Projets = dynamic(() => import("./components/sections/Projects"));
const Parcours = dynamic(() => import("./components/sections/Parcours"));
const CompetenceMatrix = dynamic(() => import("./components/sections/CompetenceMatrix"));
const Contact = dynamic(() => import("./components/sections/Contact"));
const Footer = dynamic(() => import("./components/sections/Footer"));

type PageSearchParams = Record<string, string | string[] | undefined>;

type PageProps = {
  searchParams?: Promise<PageSearchParams> | PageSearchParams;
};

const getContactStatus = (value: string | string[] | undefined): ContactStatus | undefined => {
  if (value === "success" || value === "error") {
    return value;
  }

  return undefined;
};

const parseBrowserLocale = (acceptLanguageHeader: string | null): Locale => {
  if (!acceptLanguageHeader) return "fr";

  const normalizedLocaleCandidates = acceptLanguageHeader
    .split(",")
    .map((entry) => entry.trim())
    .map((entry) => {
      const [rawTag, rawQValue] = entry.split(";q=");
      const quality = rawQValue ? Number.parseFloat(rawQValue) : 1;
      const tag = rawTag.toLowerCase();

      let locale: Locale | null = null;
      if (tag.startsWith("en")) locale = "en";
      if (tag.startsWith("fr")) locale = "fr";

      return {
        locale,
        quality: Number.isFinite(quality) ? quality : 0,
      };
    })
    .filter((candidate): candidate is { locale: Locale; quality: number } => candidate.locale !== null)
    .sort((a, b) => b.quality - a.quality);

  return normalizedLocaleCandidates[0]?.locale ?? "fr";
};

export default async function Page({ searchParams }: PageProps) {
  const requestHeaders = await headers();
  const initialLocale = parseBrowserLocale(requestHeaders.get("accept-language"));
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const contactStatus = getContactStatus(resolvedSearchParams?.contact);

  return (
    <LanguageProvider initialLocale={initialLocale}>
      <PageLoader>
        <Header />
        <ThemeToggle />

        {/* IMPORTANT: offset exact pour démarrer juste sous le header fixe */}
        <main style={{ paddingTop: "var(--header-height)" }}>
          <Home />

          <ProgressiveSection id="biographie" rootMargin="0px 0px 280px 0px" placeholderMinHeight="95vh">
            <Biographie />
          </ProgressiveSection>

          <ProgressiveSection id="tech" rootMargin="0px 0px 240px 0px" placeholderMinHeight="90vh">
            <Tech />
          </ProgressiveSection>

          <ProgressiveSection id="projets" rootMargin="0px 0px 120px 0px" placeholderMinHeight="125vh">
            <>
              <h2 className="text-[50px] text-center uppercase text-[rgb(var(--c4))] whitespace-nowrap mt-50 md:text-[100px]">
                <LocalizedText fr="Mes Projets" en="My Projects" />
              </h2>
              <Projets />
            </>
          </ProgressiveSection>

          <ProgressiveSection id="parcours" rootMargin="0px 0px 180px 0px" placeholderMinHeight="95vh">
            <Parcours />
          </ProgressiveSection>

          <ProgressiveSection id="competences" rootMargin="0px 0px 220px 0px" placeholderMinHeight="120vh">
            <CompetenceMatrix />
          </ProgressiveSection>

          <ProgressiveSection id="contact" rootMargin="0px 0px 220px 0px" placeholderMinHeight="80vh">
            <Contact status={contactStatus} />
          </ProgressiveSection>

          <Footer />
        </main>
      </PageLoader>
    </LanguageProvider>
  );
}
