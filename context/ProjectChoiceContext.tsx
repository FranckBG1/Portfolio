"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

/* Ce que le visiteur a en tête. Choisi dans le Hero, repris dans Contact. */
export const SITE_KINDS = ["vitrine", "boutique", "mobile", "outil"] as const;
export type SiteKind = (typeof SITE_KINDS)[number];
export type Choice = SiteKind | "poste" | null;

const Ctx = createContext<{ choice: Choice; setChoice: (c: Choice) => void }>({
  choice: null,
  setChoice: () => {},
});

export function ProjectChoiceProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice>(null);
  return <Ctx.Provider value={{ choice, setChoice }}>{children}</Ctx.Provider>;
}

export const useProjectChoice = () => useContext(Ctx);
