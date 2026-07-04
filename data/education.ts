export interface Education {
  id: string;
  school: string;
  degree: string;
  degree_en?: string;
  specialization?: string;
  specialization_en?: string;
  period: string;
  location: string;
  highlights: string[];
  highlights_en?: string[];
  current?: boolean;
}

export const education: Education[] = [
  {
    id: "esigelec",
    school: "ESIGELEC",
    degree: "Diplôme d'Ingénieur Généraliste",
    degree_en: "General Engineering Degree",
    specialization: "Développement logiciel, test et qualité",
    specialization_en: "Software development, testing and quality",
    period: "2023 – 2026",
    location: "Poitiers, France",
    current: true,
    highlights: [
      "Développement logiciel : DevOps, programmation orientée objet (POO), TDD et assurance qualité",
      "Qualité logicielle : assurance, performance, stabilité et tests logiciels",
      "Architecture des systèmes d'information et cybersécurité",
      "Cloud & DevOps : Infrastructure as Code (IaC), déploiement et cloud computing",
      "Management et suivi de projet",
    ],
    highlights_en: [
      "Software development: DevOps, object-oriented programming (OOP), TDD and quality assurance",
      "Software quality: assurance, performance, stability and software testing",
      "Information systems architecture and cybersecurity",
      "Cloud & DevOps: Infrastructure as Code (IaC), deployment and cloud computing",
      "Project management and monitoring",
    ],
  },
  {
    id: "saint-jean",
    school: "Institut Saint Jean Ingénieur",
    degree: "Diplôme d'Ingénieur en Génie Logiciel et Système d'Information",
    degree_en: "Engineering Degree in Software Engineering and Information Systems",
    period: "2022 – 2023",
    location: "Yaoundé, Cameroun",
    highlights: [
      "Formation en développement web Java",
      "Conception et gestion de bases de données",
      "Fondamentaux du génie logiciel et des systèmes d'information",
    ],
    highlights_en: [
      "Web development training in Java",
      "Database design and management",
      "Software engineering and information systems fundamentals",
    ],
  },
  {
    id: "esprit",
    school: "ESPRIT",
    degree: "Classe Préparatoire CPGE MPSI / MP",
    degree_en: "Preparatory Class CPGE MPSI / MP",
    period: "2020 – 2022",
    location: "Tunis, Tunisie",
    highlights: [
      "Formation scientifique intensive en mathématiques, physique et informatique",
      "Initiation à la programmation Python et aux bases de données avec SQLite",
    ],
    highlights_en: [
      "Intensive scientific training in mathematics, physics and computer science",
      "Introduction to Python programming and databases with SQLite",
    ],
  },
];
