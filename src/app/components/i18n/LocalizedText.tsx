"use client";

import type { ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";

type LocalizedTextProps = {
  fr: ReactNode;
  en: ReactNode;
};

export default function LocalizedText({ fr, en }: LocalizedTextProps) {
  const { isEn } = useLanguage();
  return <>{isEn ? en : fr}</>;
}
