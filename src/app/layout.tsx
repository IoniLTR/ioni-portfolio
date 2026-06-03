import type { Metadata, Viewport } from "next";
import "./globals.css";
import { korium, poppins } from "./fonts";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ioni-letellier.fr").replace(/\/$/, "");
const defaultTitle = "Ioni Letellier | Developpeur Web Full-Stack";
const defaultDescription =
  "Portfolio d'Ioni Letellier, developpeur web full-stack en recherche d'alternance pour septembre 2026, specialise en Next.js, TypeScript et applications orientees data.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Ioni Letellier",
  },
  description: defaultDescription,
  applicationName: "Portfolio Ioni Letellier",
  keywords: [
    "Ioni Letellier",
    "developpeur web full-stack",
    "alternance developpement web",
    "Next.js",
    "TypeScript",
    "portfolio developpeur",
  ],
  authors: [{ name: "Ioni Letellier", url: siteUrl }],
  creator: "Ioni Letellier",
  publisher: "Ioni Letellier",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Portfolio Ioni Letellier",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/io-face.webp",
        width: 1200,
        height: 630,
        alt: "Portrait de Ioni Letellier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/io-face.webp"],
  },
  icons: {
    icon: [
      { url: "/images/logos/FAVICON-BLACK.ico", media: "(prefers-color-scheme: light)" },
      { url: "/images/logos/FAVICON-BLANC.ico", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0C18" },
    { media: "(prefers-color-scheme: light)", color: "#F4F6FC" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ioni Letellier",
    url: siteUrl,
    jobTitle: "Developpeur Web Full-Stack",
    sameAs: ["https://www.linkedin.com/in/ioni-letellier/", "https://github.com/IoniLTR"],
  };

  return (
    <html lang="fr" className={`${korium.variable} ${poppins.variable}`}>
      <body className="antialiased font-main bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
