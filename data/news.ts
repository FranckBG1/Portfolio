import type { NewsEvent } from "@/types";

export const newsEvents: NewsEvent[] = [
  /* ── HACKATHONS (4) ─────────────────────────────────── */
  {
    id: "hack-1",
    title: "GCPU Agentic AI Hackathon — Google Cloud",
    title_en: "GCPU Agentic AI Hackathon — Google Cloud",
    date: "2025-10-31",
    location: "Siège Google, Paris · France",
    description:
      "Compétition nationale d'un mois organisée par Google Cloud — 25 écoles, 50 équipes, 29 projets soumis, 11 finalistes. " +
      "Thème : IA agentique (Healthcare, Education, Energy, Data Intelligence, Disability). " +
      "Notre équipe a conçu Zenflow, un chatbot santé mentale multi-agents avec orchestrateur central, protocole d'urgence 3114 et intégration Google Calendar. " +
      "Deux équipes ESIGELEC Poitiers dans le Top 5 à la finale au siège de Google Paris; La vidéo présente notre pitch avec demo d'utilisation de la solution zenflow qu'on a proposée",
    description_en:
      "One-month national competition organized by Google Cloud — 25 schools, 50 teams, 29 submitted projects, 11 finalists. " +
      "Theme: agentic AI (Healthcare, Education, Energy, Data Intelligence, Disability). " +
      "Our team designed Zenflow, a multi-agent mental health chatbot with a central orchestrator, 3114 emergency protocol and Google Calendar integration. " +
      "Two ESIGELEC Poitiers teams in the Top 5 at the final at Google's Paris headquarters; the video shows our pitch with a demo of the Zenflow solution we proposed.",
    result: "Top 5 · Nationale",
    photos: [],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782838050/20-zenflow-pitch-demo_37o5sj66_gegrz6.mp4"],
    label: "hackathon",
  },
  {
    id: "hack-2",
    title: "GCPU Generative AI Hackathon — Google Cloud",
    title_en: "GCPU Generative AI Hackathon — Google Cloud",
    date: "2024-10-31",
    location: "Siège Google, Paris · France",
    description:
      "Édition 2024 du hackathon GCPU Google Cloud, axée sur l'IA Générative. " +
      "Notre équipe a atteint la finale et donné un speech de présentation au siège de Google à Paris devant un jury d'experts Google Cloud et de partenaires. " +
      "Une expérience de pitch et de prototypage intensif sur des problématiques réelles avec les outils Gemini et Google Cloud.",
    description_en:
      "2024 edition of the GCPU Google Cloud hackathon, focused on Generative AI. " +
      "Our team reached the final and gave a presentation speech at Google's Paris headquarters in front of a jury of Google Cloud experts and partners. " +
      "An intensive pitching and prototyping experience on real-world challenges using Gemini and Google Cloud tools.",
    result: "Finaliste · Siège Google",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_hack_gcp1_ql9orn.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_hack_gcp1__rs3v7w.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_hack_gcp1_2_kqrczl.jpg",
    ],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782835405/video_hack_gcp1_mo8hpt.mp4"],
    label: "hackathon",
  },
  {
    id: "hack-3",
    title: "GreenHathon — IA Frugale · ALTEN",
    title_en: "GreenHathon — Frugal AI · ALTEN",
    date: "2025-02-20",
    location: "ESIGELEC, Poitiers · France",
    description:
      "Challenge organisé par ALTEN sur le thème « Passer de l'IA de performance à l'IA de pertinence » — une occasion concrète d'apprendre à utiliser l'IA de façon responsable. " +
      "L'objectif : concevoir le classifieur d'images le plus frugal possible, applicable à des secteurs critiques (médecine, industrie, environnement, marketing, sécurité). " +
      "Contrainte centrale : l'empreinte environnementale du modèle ne devait pas dépasser celle de l'aviation. " +
      "Notre équipe a terminé 2ème en optimisant un modèle de deep learning alliant précision et sobriété computationnelle. " +
      "La vidéo présente la démo de notre solution.",
    description_en:
      "Challenge organized by ALTEN on the theme 'Moving from performance AI to relevant AI' — a concrete opportunity to learn how to use AI responsibly. " +
      "Goal: design the most frugal image classifier possible, applicable to critical sectors (medicine, industry, environment, marketing, security). " +
      "Central constraint: the model's environmental footprint must not exceed that of aviation. " +
      "Our team finished 2nd by optimizing a deep learning model combining accuracy and computational frugality. " +
      "The video shows our solution demo.",
    result: "🥈 2ème place",
    photos: [],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782835405/demo-groupe2__bhmfbb.mp4"],
    label: "hackathon",
  },
  {
    id: "hack-4",
    title: "Hackathon Hutchinson — IA pour la Supervision Industrielle",
    title_en: "Hackathon Hutchinson — AI for Industrial Supervision",
    date: "2025-09-26",
    location: "ESIGELEC, Poitiers · France",
    description:
      "Challenge de 38 heures organisé par Hutchinson autour d'une problématique industrielle concrète : dans le cadre d'une supervision vérifiant l'état de plusieurs services, étudier l'apport de l'IA pour prévenir les incidents et détecter les anomalies. " +
      "Près de 500 Go de données réelles ont été fournis pour entraîner les modèles — un volume qui a mis à rude épreuve les ressources disponibles et nécessité des stratégies d'optimisation sur des machines sous pression. " +
      "Le format 38h a imposé une gestion rigoureuse de l'énergie : lutte contre la fatigue, itérations rapides, décisions sous contrainte de temps face à la complexité des solutions à concevoir. " +
      "Des activités de détente et de yoga étaient au programme pour maintenir la cohésion et la concentration des équipes tout au long de l'événement.",
    description_en:
      "38-hour challenge organized by Hutchinson around a concrete industrial problem: studying how AI can prevent incidents and detect anomalies in a supervision system checking the state of multiple services. " +
      "Nearly 500 GB of real data were provided to train the models — a volume that pushed available resources to their limits and required optimization strategies on machines under pressure. " +
      "The 38h format imposed rigorous energy management: fighting fatigue, rapid iterations, time-constrained decisions amid the complexity of solutions to design. " +
      "Relaxation and yoga activities were on the program to maintain team cohesion and focus throughout the event.",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173186/C0876T01_wnqhpx.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/C0894T01_s7rtr4.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/C0898T01_ap8cp7.jpg",
      "/images/events/DSC03475.jpg",
      "/images/events/DSC03741 2.jpg",
      "/images/events/DSC03971.jpg",
      "/images/events/DSC03998.jpg",
    ],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782835406/hack4_gtuh5g.mp4"],
    label: "hackathon",
  },

  /* ── FORUMS (4) ──────────────────────────────────────── */
  {
    id: "forum-1",
    title: "VivaTech 2026 — 10e Édition Anniversaire",
    title_en: "VivaTech 2026 — 10th Anniversary Edition",
    date: "2026-06-17",
    location: "Paris Expo Porte de Versailles · France",
    description:
      "10e anniversaire de VivaTech, du 17 au 20 juin 2026, sous le fil conducteur « Artificial Intelligence : impact, not illusion ». " +
      "15 000 startups, 4 000 investisseurs, 60 pavillons nationaux, une surface agrandie de 30 % — difficile d'absorber l'événement en une seule journée. " +
      "Parcourir les allées, c'est mesurer en direct jusqu'où l'IA est en train de remodeler chaque secteur : healthtech, deeptech, cybersécurité, énergie. " +
      "Temps fort : le VivaTech Festival du samedi, pensé pour les 18–35 ans, entre talks IA & société, creator economy et carrières dans la tech. " +
      "Pour un étudiant en ingénierie, ce type d'événement met les idées en mouvement — on repart avec des connexions, des projets à challenger et une vision plus nette de ce que « construire avec l'IA » signifie concrètement.",
    description_en:
      "10th anniversary of VivaTech, June 17-20, 2026, under the theme 'Artificial Intelligence: impact, not illusion.' " +
      "15,000 startups, 4,000 investors, 60 national pavilions, a 30% larger floor space — hard to absorb the event in a single day. " +
      "Walking the aisles is witnessing firsthand how AI is reshaping every sector: healthtech, deeptech, cybersecurity, energy. " +
      "Highlight: the Saturday VivaTech Festival, designed for 18-35 year olds, featuring AI & society talks, creator economy and tech careers. " +
      "For an engineering student, this type of event gets ideas moving — you leave with connections, projects to challenge, and a sharper vision of what 'building with AI' actually means.",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_viva_2026_dj8f0t.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_viva_2026_1_ft1ach.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_viva_2026_2_tzwh5a.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173190/Image_viva_2026_3_zwmzpd.jpg",
    ],
    label: "forum",
  },
  {
    id: "forum-2",
    title: "VivaTech 2025 — Quand l'Europe s'affirme dans la course à l'IA",
    title_en: "VivaTech 2025 — When Europe Asserts Itself in the AI Race",
    date: "2025-06-11",
    location: "Paris Expo Porte de Versailles · France",
    description:
      "9e édition de VivaTech, du 11 au 14 juin 2025 : 165 000 participants, 13 500 startups, 3 500 exposants, 3 200 investisseurs. " +
      "Les chiffres donnent le vertige, mais c'est l'ambiance sur le floor qui marque vraiment. " +
      "L'annonce qui a électrisé la salle : le partenariat historique Mistral AI × Nvidia, salué par Emmanuel Macron venu rappeler les ambitions de la France dans la course mondiale à l'IA. " +
      "Entre keynotes, pitchs et démos live sur l'IA, la cybersécurité, la santé numérique et les technologies durables, l'édition 2025 a confirmé que l'Europe s'impose comme un acteur sérieux — et que les opportunités pour les développeurs et ingénieurs dans cet écosystème n'ont jamais été aussi ouvertes.",
    description_en:
      "9th edition of VivaTech, June 11-14, 2025: 165,000 participants, 13,500 startups, 3,500 exhibitors, 3,200 investors. " +
      "The numbers are staggering, but it's the atmosphere on the floor that really sticks. " +
      "The announcement that electrified the room: the historic Mistral AI × Nvidia partnership, hailed by Emmanuel Macron who came to assert France's ambitions in the global AI race. " +
      "Between keynotes, pitches and live demos on AI, cybersecurity, digital health and sustainable technologies, the 2025 edition confirmed that Europe is establishing itself as a serious player — and that opportunities for developers and engineers in this ecosystem have never been more open.",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173191/IMG_2023_a0bhun.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173190/IMG_1954_f00aqw.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173190/IMG_1995_hxlaly.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173190/IMG_1970_rh8e3w.jpg",
    ],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782835407/IMG_2020_sfznhl.mov"],
    label: "forum",
  },
  {
    id: "forum-3",
    title: "Visite Immersive SAP Paris — Entreprise & IA Joule",
    title_en: "Immersive Visit at SAP Paris — Enterprise & AI Joule",
    date: "2026-06-15",
    location: "SAP France, Paris · France",
    description:
      "Visite immersive dans les bureaux parisiens de SAP — l'occasion de plonger dans l'univers d'un des leaders mondiaux du logiciel d'entreprise. " +
      "Au programme : comprendre ce que SAP propose concrètement, des ERP aux solutions Cloud, en passant par la supply chain, la finance et la gestion des relations clients. " +
      "Un temps fort : la démonstration du cycle de vie d'une commande client de bout en bout — de la saisie à la livraison — pour voir comment des milliers d'entreprises pilotent leurs opérations en temps réel. " +
      "Découverte de Joule, le copilote IA génératif de SAP intégré à l'ensemble de sa suite : capable de répondre en langage naturel, d'anticiper des actions métier et d'accélérer des processus complexes. " +
      "Une visite qui donne une autre perspective sur ce que signifie « l'IA en entreprise » — pas un chatbot gadget, mais un levier profondément ancré dans les flux opérationnels réels.",
    description_en:
      "Immersive visit to SAP's Paris offices — a chance to dive into the world of one of the global leaders in enterprise software. " +
      "On the agenda: understanding what SAP concretely offers, from ERPs to Cloud solutions, supply chain, finance and CRM. " +
      "Highlight: the end-to-end demonstration of a customer order lifecycle — from entry to delivery — to see how thousands of companies manage their operations in real time. " +
      "Discovery of Joule, SAP's generative AI copilot integrated across its entire suite: able to respond in natural language, anticipate business actions and accelerate complex processes. " +
      "A visit that gives a different perspective on what 'enterprise AI' means — not a gadget chatbot, but a lever deeply embedded in real operational flows.",
    photos: ["https://res.cloudinary.com/dppbwwgv/image/upload/v1783173189/Image_ea7p8j.jpg"],
    videos: [],
    label: "forum",
  },
  {
    id: "forum-4",
    title: "Ambassadeur ESIGELEC — Salons Studyrama · Figaro · L'Étudiant",
    title_en: "ESIGELEC Ambassador — Studyrama · Figaro · L'Étudiant Fairs",
    date: "2025-10-01",
    location: "France · Itinérant",
    description:
      "Rôle d'ambassadeur de l'école lors des grands salons d'orientation de poursuite d'études supérieures — Studyrama, Le Figaro Étudiant, L'Étudiant. " +
      "Représenter ESIGELEC face à des centaines de lycéens et étudiants, c'est avant tout un exercice de communication : écouter, reformuler, adapter son discours à chaque interlocuteur, qu'il hésite encore ou cherche une école d'ingénieurs ciblée. " +
      "Une expérience qui a profondément développé ma communication — capacité à vulgariser des sujets techniques, convaincre avec authenticité et trouver les bons mots face à des profils très différents. " +
      "Au-delà de la représentation de l'école, l'objectif était d'inspirer les générations suivantes à oser la poursuite d'études supérieures. " +
      "Plus d'une dizaine de salons au cours de mon cursus — une expérience récurrente qui a autant façonné mes soft skills que ma vision de l'écosystème éducatif.",
    description_en:
      "Role as school ambassador at major higher education orientation fairs — Studyrama, Le Figaro Étudiant, L'Étudiant. " +
      "Representing ESIGELEC to hundreds of high school and university students is above all a communication exercise: listening, rephrasing, adapting one's speech to each person, whether they're still hesitant or looking for a specific engineering school. " +
      "An experience that profoundly developed my communication skills — ability to simplify technical topics, convince with authenticity, and find the right words for very different profiles. " +
      "Beyond representing the school, the goal was to inspire the next generations to pursue higher education. " +
      "Over ten events throughout my studies — a recurring experience that shaped my soft skills as much as my vision of the educational ecosystem.",
    result: "10+ Salons · Ambassadeur",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173213/11d32b34-1e76-4d81-84a9-8fb8b3aa4948_w2lz9x.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173213/3bb36206-cb0c-40e8-ba36-2a9ec98273d3_f1ruhu.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173213/IMG_1223_s0rern.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173214/IMG_1326_wmazw6.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173213/IMG_1336_qrrpdd.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173214/IMG_2597_glc5zx.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173214/IMG_2716_dw8hgg.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173214/IMG_2718_e6tnyh.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173214/IMG_4136_e5oter.jpg",
    ],
    label: "forum",
  },

  /* ── CHALLENGES (3) ──────────────────────────────────── */
  {
    id: "challenge-1",
    title: "C0D1NG UP 2026 — 12e Édition",
    title_en: "C0D1NG UP 2026 — 12th Edition",
    date: "2026-03-22",
    location: "Université de Poitiers · France",
    description:
      "12e édition de C0D1NG UP — le 22 mars 2026 à la bibliothèque universitaire de Sciences de l'Université de Poitiers, dans le cadre de la Semaine des mathématiques (thème « Égalités »). " +
      "Le principe : des énigmes algorithmiques et problèmes d'optimisation à résoudre en équipe de deux, sous contrainte de temps, mêlant modélisation mathématique, créativité et efficacité du code. " +
      "Le niveau monte chaque année — participants venus en présentiel ou à distance de toute la France, entre étudiants, développeurs et passionnés. " +
      "Notre équipe a terminé 3ème — une progression significative par rapport à l'édition précédente, fruit d'un meilleur sens de la compétition et d'une approche plus structurée face aux problèmes d'optimisation.",
    description_en:
      "12th edition of C0D1NG UP — March 22, 2026 at the Sciences university library of the University of Poitiers, as part of Mathematics Week (theme 'Equalities'). " +
      "The concept: algorithmic puzzles and optimization problems to solve in teams of two, under time pressure, combining mathematical modeling, creativity and code efficiency. " +
      "The level rises every year — participants attending in person or remotely from across France, including students, developers and enthusiasts. " +
      "Our team finished 3rd — a significant improvement over the previous edition, the result of better competitive awareness and a more structured approach to optimization problems.",
    result: "🥉 4ème place",
    photos: ["https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Image_5_byvvbo.jpg"],
    label: "challenge",
  },
  {
    id: "challenge-2",
    title: "C0D1NG UP 2025 — 11e Édition",
    title_en: "C0D1NG UP 2025 — 11th Edition",
    date: "2025-03-16",
    location: "Université de Poitiers · France",
    description:
      "11e édition de C0D1NG UP — le 16 mars 2025 à la bibliothèque universitaire de Sciences de l'Université de Poitiers. " +
      "Environ 140 participants cette année, dont 91 sur place (un record de présence), venus d'horizons variés : étudiants, professionnels, passionnés de programmation. " +
      "Défi central : concevoir l'algorithme le plus efficace possible pour guider un robot planteur de graines dans un potager — un problème d'optimisation combinatoire nécessitant une bonne modélisation et un code robuste sur plusieurs jeux de données. " +
      "Première participation pour moi : 11e au classement final. Une découverte du format compétition, un premier repère pour mesurer où j'en suis — et une bonne raison de revenir l'année suivante.",
    description_en:
      "11th edition of C0D1NG UP — March 16, 2025 at the Sciences university library of the University of Poitiers. " +
      "About 140 participants this year, with 91 on-site (a record attendance), from various backgrounds: students, professionals, programming enthusiasts. " +
      "Central challenge: design the most efficient algorithm to guide a seed-planting robot in a vegetable garden — a combinatorial optimization problem requiring good modeling and robust code across multiple datasets. " +
      "First-time participation for me: 11th place in the final ranking. A discovery of the competition format, a first benchmark to gauge where I stand — and a good reason to come back the following year.",
    photos: ["https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Image_4_klweb6.jpg"],
    videos: ["https://res.cloudinary.com/dppbwwgv/video/upload/v1782835405/codingup_s12dez.mp4"],
    label: "challenge",
  },
  {
    id: "challenge-3",
    title: "AWS Community GameDay Europe 2026",
    title_en: "AWS Community GameDay Europe 2026",
    date: "2026-03-17",
    location: "Poitiers · France",
    description:
      "Événement pan-européen synchronisé rassemblant 53 AWS User Groups dans 23 pays et plus de 50 villes — le 17 mars 2026, toutes les équipes s'affrontent avec les mêmes défis, la même horloge, et un classement unique. " +
      "Le format est radical : 2 heures de compétition directement dans la console AWS, sans slides, sans tutoriels, sans instructions étape par étape. " +
      "Les équipes incarnent des nouvelles recrues confrontées à des problèmes réels de production — cloud natif, IA, sécurité, observabilité — et doivent trouver leur chemin face à des énoncés intentionnellement ambigus. " +
      "42 équipes engagées au niveau international. Notre équipe a terminé 1ère à Poitiers et 2e en France — récompensée d'une médaille officielle AWS Community GameDay.",
    description_en:
      "Pan-European synchronized event bringing together 53 AWS User Groups across 23 countries and over 50 cities — on March 17, 2026, all teams compete with the same challenges, the same clock, and a single ranking. " +
      "The format is radical: 2 hours of competition directly in the AWS console, no slides, no tutorials, no step-by-step instructions. " +
      "Teams play new recruits facing real production problems — cloud native, AI, security, observability — and must find their way through intentionally ambiguous problem statements. " +
      "42 teams engaged internationally. Our team finished 1st in Poitiers and 2nd in France — awarded an official AWS Community GameDay medal.",
    result: "🥈 top 10 France · 🥇 1er Poitiers",
    photos: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Image_1_d0al1x.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Image_2_tpirky.jpg",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Image_3_unmpd7.jpg",
    ],
    label: "challenge",
  },
];
