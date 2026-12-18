import type { Highlight } from "@/types";

export const highlights: Highlight[] = [
  {
    label:       "Projets livrés",
    label_en:    "Projects Delivered",
    value:       20,
    suffix:      "+",
    description:    "Projets construits de bout en bout, du design au déploiement",
    description_en: "End-to-end projects built from design to deployment",
    icon: "Package",
    loop: true,
  },
  {
    label:       "Couverture Stack",
    label_en:    "Stack Coverage",
    value:       "Full",
    description:    "Frontend, backend, mobile, APIs et DevOps",
    description_en: "Frontend, backend, mobile, APIs, and DevOps",
    icon: "Layers",
  },
  {
    label:       "Expérience Entreprise",
    label_en:    "Work Experience",
    value:       "2 ans",
    value_en:    "2 years",
    description:    "Missions en grande autonomie dans une startup — projets concrets livrés pour de vrais clients",
    description_en: "High-autonomy missions in a startup — concrete projects delivered to real clients",
    icon: "Briefcase",
  },
  {
    label:       "Prix IT",
    label_en:    "IT Awards",
    value:       6,
    suffix:      "+",
    description:    "Distinctions et reconnaissances dans le domaine IT",
    description_en: "Awards and distinctions in the IT field",
    icon: "Trophy",
    loop: true,
  },
];

export const strengthTags = [
  "Full-Stack Development",
  "Mobile Apps (Flutter)",
  "REST API Design",
  "Backend Architecture",
  "Cloud & Deployment",
  "Software Quality",
  "Team Collaboration",
  "Problem Solving",
];
