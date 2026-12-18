"use client";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LanguageProvider } from "./LanguageContext";
import { ProjectChoiceProvider } from "./ProjectChoiceContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ProjectChoiceProvider>{children}</ProjectChoiceProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
