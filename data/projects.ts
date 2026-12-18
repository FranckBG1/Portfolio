import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "wave-up-health",
    title: "Application Mobile — Wave Up Health",
    context:
      "Projet d'alternance au sein de Wave Up Health (Poitiers) — startup spécialisée dans la santé connectée. Objectif : développer une application mobile permettant la visualisation et l'interaction avec des données géospatiales et des environnements 3D, destinée aux professionnels de santé et aux patients.",
    context_en:
      "Apprenticeship project at Wave Up Health (Poitiers) — a startup specializing in connected health. Goal: develop a mobile app enabling visualization and interaction with geospatial data and 3D environments, aimed at healthcare professionals and patients.",
    contribution:
      "Face au besoin d'étendre la solution mobile à des partenaires externes, j'ai d'abord développé l'application Flutter de bout en bout — cartographie interactive, rendu 3D, consommation d'APIs JavaScript via ponts natifs — puis conçu et déployé une API robuste associée, hébergée et déployée on-premise, pour rendre la solution interopérable et disponible à l'échelle. J'ai rédigé la documentation technique complète de l'API. En parallèle, j'ai contribué activement aux cycles de développement en environnement professionnel : méthodologies Scrum et Agile au quotidien, cycle en V pour les phases de qualification, revues de code, livraisons continues via TestFlight et conteneurisation Docker.",
    contribution_en:
      "Facing the need to extend the mobile solution to external partners, I first developed the Flutter app end-to-end — interactive mapping, 3D rendering, consuming JavaScript APIs via native bridges — then designed and deployed a robust accompanying API, hosted and deployed on-premise, to make the solution interoperable and available at scale. I wrote the complete technical API documentation. In parallel, I actively contributed to development cycles in a professional environment: Scrum and Agile methodologies daily, V-model for qualification phases, code reviews, continuous delivery via TestFlight and Docker containerization.",
    result:
      "Application mobile fonctionnelle en production, livrée en continu sur TestFlight. Montée en compétence rapide sur un stack mobile avancé (Flutter, 3D, géospatial) dans un contexte d'entreprise réel avec des contraintes de qualité et de délais.",
    result_en:
      "Functional mobile app in production, continuously delivered via TestFlight. Rapid skill growth on an advanced mobile stack (Flutter, 3D, geospatial) in a real corporate context with quality and deadline constraints.",
    stack: ["Flutter", "Dart", "JavaScript", "Docker", "TestFlight", "REST API"],
    period: "Sept. 2024 – présent",
    professional: true,
    featured: true,
    category: "mobile",
  },
  {
    id: "stock-management",
    title: "Stock & Sales Management App",
    context:
      "Développé pour remplacer un suivi manuel des ventes et du stock pour une petite entreprise. L'objectif : numériser les opérations quotidiennes et offrir au gérant une visibilité en temps réel sur ses stocks et ses revenus. Livré au client sous version desktop.",
    context_en:
      "Developed to replace manual sales and inventory tracking for a small business. The goal: digitize daily operations and give the manager real-time visibility into stock levels and revenue. Delivered to the client as a desktop application.",
    contribution:
      "Conception et développement de l'application de bout en bout — modèle de données, API REST et interface Angular. Système de rôles : le vendeur accède uniquement aux opérations de vente et de stock du jour, tandis que l'administrateur dispose d'une vue globale — chiffre d'affaires, historique complet des événements, gestion des utilisateurs. Les captures présentées en démo utilisent des données de test.",
    contribution_en:
      "Full end-to-end design and development — data model, REST API and Angular interface. Role-based access: the salesperson only accesses daily sales and stock operations, while the admin has a global view — revenue, full event history, user management. Screens shown in the demo use test data.",
    result:
      "Suppression des erreurs de suivi manuel, réduction du temps de réconciliation, et visibilité quotidienne claire sur les niveaux de stock et les performances de vente. Produit livré et déployé chez le client.",
    result_en:
      "Eliminated manual tracking errors, reduced reconciliation time, and provided clear daily visibility into stock levels and sales performance. Product delivered and deployed at the client's site.",
    stack: ["Java", "Spring Boot", "Angular", "REST API", "PostgreSQL"],
    period: "Mars 2026",
    coverIndex: 5,
    screenshots: [
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_182519_hm3rf5.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_182701_vahn42.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_182743_obxkok.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_182837_hzrw1n.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173186/Capture_d_%C3%A9cran_2026-06-30_182914_myxda3.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_183007_axwt4u.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_183027_jvnwrx.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173187/Capture_d_%C3%A9cran_2026-06-30_183101_wvww8q.png",
      "https://res.cloudinary.com/dppbwwgv/image/upload/v1783173188/Capture_d_%C3%A9cran_2026-06-30_183133_clussb.png",
    ],
    githubUrl: "#",
    featured: true,
    category: "web",
  },
  {
    id: "securevault",
    title: "SecureVault — Gestionnaire de Mots de Passe Chiffré",
    context:
      "Application desktop de gestion de mots de passe répondant au besoin de stocker des comptes en ligne de manière sécurisée, sans dépendance à un cloud tiers. Conçue pour être accessible aux utilisateurs non experts tout en respectant les standards de sécurité modernes.",
    context_en:
      "Desktop password manager addressing the need to store online accounts securely, without reliance on a third-party cloud. Designed to be accessible to non-expert users while meeting modern security standards.",
    contribution:
      "Projet réalisé en équipe — contribution sur plusieurs fonctionnalités clés : interface desktop PySide6 (écrans de connexion, tableau de bord, paramètres, générateur de mots de passe), intégration du backend Flask, base de données SQLite chiffrée avec SQLCipher et hashage PBKDF2 (aucune donnée en clair). Implémentation du chiffrement AES-256 avec mot de passe maître, verrouillage automatique après inactivité, analyse de robustesse des mots de passe et copie sécurisée avec effacement automatique. Conteneurisation avec Docker et docker-compose.",
    contribution_en:
      "Team project — contributed across several key features: PySide6 desktop UI (login screens, dashboard, settings, password generator), Flask backend integration, SQLite database encrypted with SQLCipher and PBKDF2 hashing (no plaintext data). AES-256 encryption with master password, auto-lock after inactivity, password strength analysis, and secure clipboard with auto-clear. Containerized with Docker and docker-compose.",
    result:
      "Prototype fonctionnel livré avec chiffrement bout-en-bout, ouverture en moins de 2 secondes, et zéro donnée stockée en clair. Tests backend couvrant les flux d'authentification et de chiffrement.",
    result_en:
      "Functional prototype delivered with end-to-end encryption, under 2-second startup, and zero plaintext data stored. Backend tests covering authentication and encryption flows.",
    stack: ["Python", "Flask", "PySide6", "SQLite", "SQLCipher", "Docker", "HTML", "CSS"],
    period: "Nov. 2025",
    demoUrl: "https://secure-vault-76dx7dwc2-franck-nkoma.vercel.app",
    githubUrl: "https://github.com/FranckBG1/SecureVault",
    featured: true,
    category: "backend",
  },
  {
    id: "sports-management",
    title: "Sports Activities Management App",
    context:
      "Projet académique en équipe pour gérer des activités sportives, les inscriptions et la planification. Nécessitait une conception d'API claire et une logique backend solide dans des délais contraints.",
    context_en:
      "Academic team project to manage sports activities, registrations and scheduling. Required a clean API design and solid backend logic under tight deadlines.",
    contribution:
      "Pilotage du développement backend : conception de l'architecture API, implémentation de la logique métier pour les réservations et la planification des activités, coordination de l'équipe tout au long du sprint.",
    contribution_en:
      "Led backend development: designed the API architecture, implemented business logic for bookings and activity scheduling, coordinated the team throughout the sprint.",
    result:
      "Backend fonctionnel livré dans les délais, avec une API REST propre que l'équipe frontend a pu intégrer sans friction.",
    result_en:
      "Functional backend delivered on time, with a clean REST API the frontend team integrated without friction.",
    stack: ["Python", "Flask", "REST API", "SQLite", "Pytest"],
    period: "Nov. 2025",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "backend",
  },
  {
    id: "zenflow",
    title: "Zenflow — Chatbot Santé Mentale Multi-Agents",
    context:
      "Projet réalisé lors du GCPU Agentic AI Hackathon Google Cloud 2025 (thème Healthcare & Life Sciences). Objectif : concevoir un chatbot capable d'orienter des patients en détresse psychologique, de gérer leurs rendez-vous et de détecter les situations d'urgence psychiatrique en temps réel. Le projet intègre également un module de détection d'émotions par caméra (Emotion App), conçu pour être embarqué comme frame dans la partie mobile.",
    context_en:
      "Project built at the GCPU Agentic AI Hackathon Google Cloud 2025 (Healthcare & Life Sciences theme). Goal: design a chatbot able to guide patients in psychological distress, manage their appointments, and detect psychiatric emergencies in real time. The project also integrates an emotion detection module via camera (Emotion App), designed to be embedded as a frame in the mobile interface.",
    contribution:
      "Architecture complète d'un orchestrateur central pilotant 7 agents spécialisés : EmergencyAgent (protocole 3114 — bannière persistante), CollectionAgent (extraction de 5 paramètres psychologiques : émotion, causes, durée, symptômes, intensité), AnalysisAgent (score de sévérité 0-10), CalendarAgent (analyse et allègement de l'agenda Google si surcharge > 8h/jour), BookingAgent (génération de 3 créneaux adaptés), RecommendationAgent (exercices de respiration, méditation, yoga) et ConversationAgent (fluidité). Machine à 6 états : ROUTING → EMERGENCY → COLLECTING → CONFIRMATION → ANALYZING → FINAL_RESPONSE.",
    contribution_en:
      "Complete architecture of a central orchestrator driving 7 specialized agents: EmergencyAgent (3114 protocol — persistent banner), CollectionAgent (5 psychological parameters: emotion, causes, duration, symptoms, intensity), AnalysisAgent (severity score 0-10), CalendarAgent (lightens Google Calendar if overload > 8h/day), BookingAgent (3 adapted time slots), RecommendationAgent (breathing, meditation, yoga) and ConversationAgent (fluidity). 6-state machine: ROUTING → EMERGENCY → COLLECTING → CONFIRMATION → ANALYZING → FINAL_RESPONSE.",
    result:
      "Système multi-agents opérationnel : détection de crise sans rupture conversationnelle, intégration réelle Google Calendar via Apps Script, taux de complétion de collecte mesurable. Top 5 national — GCPU Agentic AI Hackathon Google Cloud 2025, parmi 50 équipes issues de 25 écoles.",
    result_en:
      "Operational multi-agent system: crisis detection without conversational disruption, real Google Calendar integration via Apps Script, measurable collection completion rate. Top 5 nationally — GCPU Agentic AI Hackathon Google Cloud 2025, among 50 teams from 25 schools.",
    stack: ["Python", "Flask", "Gemini API", "Google Calendar API", "Vertex AI", "JavaScript", "HTML", "CSS"],
    period: "Oct. 2025",
    demoUrl: "https://github.com/FranckBG1/agentic-ia-agent",
    videoUrl: "https://res.cloudinary.com/dppbwwgv/video/upload/v1782838050/20-zenflow-pitch-demo_37o5sj66_gegrz6.mp4",
    githubUrl: "https://github.com/FranckBG1/agentic-ia-agent",
    featured: true,
    category: "ai",
  },
  {
    id: "emotion-detection",
    title: "Emotion App — Détection d'Émotions en Temps Réel",
    context:
      "Module complémentaire du projet Zenflow, conçu pour être intégré comme frame embarquée dans l'interface mobile du chatbot. Objectif : capturer l'état émotionnel de l'utilisateur via la caméra du navigateur et alimenter le CollectionAgent de Zenflow avec le paramètre 'émotion', sans action manuelle de la part de l'utilisateur.",
    context_en:
      "Complementary module of the Zenflow project, designed to be embedded as a frame in the chatbot's mobile interface. Goal: capture the user's emotional state via the browser's camera and feed the 'emotion' parameter to Zenflow's CollectionAgent, without any manual action from the user.",
    contribution:
      "Développement d'une application web 100% front-end utilisant un modèle de deep learning chargé directement dans le navigateur. Intégration de la capture caméra en temps réel, inférence locale sur les frames vidéo, et exposition du résultat d'émotion détectée pour consommation par le système Zenflow. Architecture sans backend : le modèle tourne entièrement côté client pour minimiser la latence.",
    contribution_en:
      "Developed a 100% front-end web app using a deep learning model loaded directly in the browser. Integrated real-time camera capture, local inference on video frames, and exposure of the detected emotion result for the Zenflow system. No-backend architecture: the model runs entirely client-side to minimize latency.",
    result:
      "Application fonctionnelle de détection d'émotions en temps réel via webcam, embarquable comme iframe dans n'importe quelle interface mobile ou web. Composant autonome et réutilisable au sein de l'écosystème Zenflow.",
    result_en:
      "Functional real-time emotion detection app via webcam, embeddable as an iframe in any mobile or web interface. Standalone and reusable component within the Zenflow ecosystem.",
    stack: ["HTML", "JavaScript", "TensorFlow.js", "Python", "Flask", "OpenCV", "Docker"],
    period: "Oct. 2025",
    demoUrl: "https://emotion-du7eumwa1-franck-nkoma.vercel.app",
    githubUrl: "https://github.com/FranckBG1/emotion-app",
    featured: true,
    category: "ai",
  },
  {
    id: "greenai",
    title: "GreenAI — Classification d'Images Frugale · ALTEN",
    context:
      "Hackathon organisé par ALTEN sur le thème « Passer de l'IA de performance à l'IA de pertinence ». Objectif : concevoir le classifieur d'images le plus frugal possible, applicable à des secteurs critiques (médecine, industrie, environnement), en maîtrisant l'empreinte carbone du modèle comme contrainte centrale — pas seulement la précision.",
    context_en:
      "Hackathon organized by ALTEN on the theme 'Moving from performance AI to relevant AI'. Goal: design the most frugal image classifier possible, applicable to critical sectors (medicine, industry, environment), with the model's carbon footprint as a central constraint — not just accuracy.",
    contribution:
      "Développement en équipe d'un pipeline de classification d'images basé sur le dataset VISA, avec suivi de l'empreinte carbone en temps réel via CodeCarbon à chaque cycle d'entraînement. Conception d'une architecture évolutive permettant de changer de framework ML. Déploiement d'une interface de démonstration interactive via Streamlit pour tester le modèle en direct.",
    contribution_en:
      "Team development of an image classification pipeline based on the VISA dataset, with real-time carbon footprint tracking via CodeCarbon at each training cycle. Designed an evolving architecture allowing ML framework swaps. Deployed an interactive demo interface via Streamlit to test the model live.",
    result:
      "2ème place du hackathon — solution reconnue pour son équilibre optimal entre précision du modèle et sobriété computationnelle. Approche Green AI appliquée concrètement : calcul du coût carbone intégré au workflow, pas en post-traitement.",
    result_en:
      "2nd place at the hackathon — solution recognized for its optimal balance between model accuracy and computational frugality. Green AI approach applied concretely: carbon cost calculation integrated into the workflow, not as post-processing.",
    stack: ["Python", "Streamlit", "CodeCarbon", "Deep Learning", "Candle"],
    period: "Fév. 2025",
    videoUrl: "https://res.cloudinary.com/dppbwwgv/video/upload/v1782835405/demo-groupe2__bhmfbb.mp4",
    githubUrl: "https://github.com/FranckBG1/GreenAI_Groupe2",
    featured: true,
    category: "ai",
  },
  {
    id: "fossball",
    title: "Fossball — Gestion de Tournois de Baby-Foot",
    context:
      "Un des premiers projets fullstack réalisés dans le cadre de ma formation. Objectif : concevoir une application web complète de gestion de tournois de baby-foot — utilisateurs, matchs, classements et statistiques en temps réel. Un projet d'apprentissage qui posait les premières briques d'une architecture MVC avec Flask.",
    context_en:
      "One of my first fullstack projects built during my studies. Goal: design a complete web application for managing foosball tournaments — users, matches, rankings and real-time statistics. A learning project that laid the first foundations of an MVC architecture with Flask.",
    contribution:
      "Développement fullstack de l'application : modèle de données SQLite, backend Flask avec authentification par session, contrôleurs pour la logique métier (tournois, matchs, classements), et gabarits HTML/CSS/JS pour l'interface. Architecture organisée en modèles / contrôleurs / gabarits / statiques.",
    contribution_en:
      "Fullstack development: SQLite data model, Flask backend with session authentication, controllers for business logic (tournaments, matches, rankings), and HTML/CSS/JS templates for the interface. Architecture organized into models / controllers / templates / statics.",
    result:
      "Application fonctionnelle de gestion de tournois avec authentification, suivi des statistiques joueurs et leaderboard. L'un de mes tout premiers projets fullstack — quelques erreurs de débutant subsistent, mais il reflète le point de départ d'une progression visible à travers les projets suivants.",
    result_en:
      "Functional tournament management app with authentication, player stats tracking and leaderboard. One of my very first fullstack projects — some beginner mistakes remain, but it reflects the starting point of visible progression through subsequent projects.",
    stack: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    period: "2024",
    demoUrl: "https://projet-conception-sites-web-fossball-pour-gestion-76uf4oo48.vercel.app",
    githubUrl: "https://github.com/FranckBG1/Projet_conception_sites_web_fossball_pour_gestion_babyfoot",
    featured: true,
    category: "web",
  },
  {
    id: "portfolio",
    title: "Portfolio — Franck NKOMA BAYEMA",
    context:
      "Portfolio personnel conçu pour présenter mon parcours, mes projets et mes expériences de façon dynamique et moderne. Objectif : créer une expérience de navigation fluide qui reflète à la fois mes compétences techniques et mon sens du détail.",
    context_en:
      "Personal portfolio designed to present my background, projects and experiences in a dynamic and modern way. Goal: create a smooth navigation experience that reflects both my technical skills and attention to detail.",
    contribution:
      "Conception et développement complets from scratch — architecture Next.js App Router, système de sections animées, composants sur-mesure : diaporama avec galerie photo/vidéo, compteurs animés en boucle, mise en valeur des résultats en texte, filtres d'événements par catégorie. Conteneurisation Docker pour le déploiement.",
    contribution_en:
      "Complete design and development from scratch — Next.js App Router architecture, animated section system, custom components: slideshow with photo/video gallery, looping animated counters, highlighted results in text, event filters by category. Docker containerization for deployment.",
    result:
      "Portfolio entièrement responsive et déployable, avec plus de 10 événements documentés, 5 projets détaillés et des animations Framer Motion optimisées. Ce que vous lisez en ce moment.",
    result_en:
      "Fully responsive and deployable portfolio, with over 10 documented events, 5 detailed projects and optimized Framer Motion animations. What you're reading right now.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Docker"],
    period: "2026",
    githubUrl: "https://github.com/FranckBG1/Portfolio",
    featured: true,
    category: "web",
  },
];
